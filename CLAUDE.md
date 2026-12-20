Follow CONTRIBUTING.md for everything about branches, versions, commits, pull requests, merging, and rollback on this repo.

Repo-specific rules for AI assistants:
- Never commit to master. Work on a branch named for the change (not the version), with the version bumped to the next -dev version first.
- The owner says whether a change is a patch or a minor update. Ask if not told.
- The version lives in SITE_VERSION (assets/layout.js) and the "currently vX.Y.Z" line in README.md. There are no ?v= numbers on asset links.
- Commit only when the owner says "commit". Update README.md first.
- Commit message: the first line is the current version (with -dev), then one line per change, with no blank lines. Never mention an AI tool and never add Co-Authored-By or any other trailer.
- Open pull requests as drafts. Don't merge until the owner says "merge". To merge: remove -dev, commit the release version, then merge with a merge commit (not squash or rebase).
- Merging to master deploys the live site automatically, so treat every merge as a release.
- Do not change anything that affects how the site is built, published, or deployed: wrangler.jsonc, .assetsignore, anything in .github/ (including CODEOWNERS and any workflows), the Cloudflare Worker and Workers Builds settings, Cloudflare DNS records, and GitHub repository settings, rulesets, and team access. If a task seems to need one of these, stop and tell the owner first.
