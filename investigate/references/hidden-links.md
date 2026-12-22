# Hidden links

Connections that following function calls will not show. Check the ones this codebase uses; skip the rest.

| Link | How to find it |
|---|---|
| Events and messages | Search the event or topic **name as text**, not the function. List both senders and listeners |
| Registration by name or annotation | Search the interface, the annotation and the registered key. Implementations may never be called directly |
| Configuration and feature flags | Search the key in config files, defaults, environment samples and admin screens. Note which value the reporter would have |
| Scheduled and background jobs | Find the scheduler's registrations. A job often has no logged-in user, request or locale, so code that needs one behaves differently |
| Database | Triggers, cascades, defaults, constraints and views in the migrations. Rows written before the fix keep their old values |
| Search indexes and caches | Find what writes the entry and what clears it. Old entries stay until rebuilt |
| Generated code | Find the source file or schema it is generated from; the change belongs there |
| Overrides and extensions | Themes, plugins, subclasses and templates that replace the default |
| Other repositories and clients | Public endpoints, published packages, shared types and webhooks. List them under Unknown if you cannot see the users |

If a link exists only at runtime and you cannot run the system, record it under **Unknown** together with the check that would settle it.
