# Large work

Use this when the work has open design choices, or would need several changes that each deserve their own review.

## Split it

Cut the work into parts that each leave the product working and can be released alone. Cut by what a user gets, not by layer: "customers can see saved cards" is a part, "all the database work" is not.

For each part, write:

- **Gives:** what works once it is in
- **Changes:** the places from the case file that belong to it
- **Needs first:** other parts it depends on
- **Proof:** how to tell it is done

Put the riskiest unknown first, in the smallest part that settles it. If a part cannot be described without "and", split it again.

## Changes that cannot happen in one step

Changing stored data, a public endpoint or a shared type usually takes three releases: add the new form beside the old one, move everything over, then remove the old one. Plan each as its own part, and say what happens to people still on the old form.

## Design choices

Give at most three options for each open choice. For each: what it is, what it costs, and what would make it the wrong choice. Recommend one. If the options differ only in taste, follow what the project already does and leave the choice out.

The person approves the split and the design choices, not every detail. Plan the first part fully. Leave the later ones as outlines, because the first part will change them.
