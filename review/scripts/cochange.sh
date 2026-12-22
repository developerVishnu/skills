#!/usr/bin/env bash
# List files that usually change together with the given file(s), from git history.
# Usage: bash cochange.sh [-n COMMITS] [-t TOP] FILE...     (run inside the repository)
# Commits that name the same ticket (ABC-123) count as one change.
# Changes touching more than 60 files are skipped: mass edits say nothing about coupling.
set -euo pipefail
commits=20000 top=20
while getopts "n:t:h" o; do case $o in
  n) commits=$OPTARG ;; t) top=$OPTARG ;;
  *) sed -n '2,5p' "$0"; exit 2 ;;
esac; done
shift $((OPTIND - 1))
[ $# -gt 0 ] || { sed -n '2,5p' "$0"; exit 2; }

targets=""
for f in "$@"; do
  p=$(git ls-files --full-name -- "$f" | head -1)
  [ -n "$p" ] || { echo "not tracked by git: $f" >&2; exit 1; }
  targets+="$p"$'\n'
done

git -c core.quotepath=off log --no-merges --no-renames --name-only -n "$commits" --format='@@%h %s' |
TARGETS="$targets" awk -v top="$top" '
  BEGIN { n = split(ENVIRON["TARGETS"], a, "\n"); for (i = 1; i <= n; i++) if (a[i] != "") want[a[i]] = 1 }
  /^@@/ {
    id = substr($1, 3)
    if (match($0, /[A-Z][A-Z0-9]+-[0-9]+/)) id = substr($0, RSTART, RLENGTH)
    next
  }
  $0 == "" { next }
  !((id, $0) in seen) {
    seen[id, $0] = 1; size[id]++; files[id] = files[id] $0 "\n"
    if ($0 in want) hit[id] = 1
  }
  END {
    for (id in hit) {
      if (size[id] > 60) { big++; continue }
      total++
      m = split(files[id], f, "\n")
      for (i = 1; i <= m; i++) if (f[i] != "" && !(f[i] in want)) count[f[i]]++
    }
    printf "%d related changes in the history searched (%d mass edits skipped)\n", total, big
    if (total < 3) print "Too few to show a pattern; treat this as no evidence."
    fflush()
    cmd = "sort -k1,1nr -k3 | head -" top
    for (p in count) if (count[p] > 1 || total < 3) printf "%d\t%d%%\t%s\n", count[p], 100 * count[p] / total, p | cmd
    close(cmd)
  }'
