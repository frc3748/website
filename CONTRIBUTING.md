# Development and Publishing Process

How changes get from your computer to <https://ragnarokrobotics.org/>. Follow these steps for every change, big or small. The site deploys automatically the moment a pull request is merged into `master`, so merging is the same as publishing.

## 1. The rules in short

1. **Never work directly on `master`.** It is protected. You can't push to it, and every change goes in through a pull request (PR).
2. **One purpose per branch and per PR.** Fix one thing, add one page, update one result.
3. **Every PR needs an owner's approval** before it can be merged. Only an owner merges.
4. **Version first.** Before you change anything, bump the version on your new branch (section 4).
5. **Test locally** before you open a PR (section 5).
6. **Never commit secrets**: no passwords, API keys, tokens, or `.env` files.

## 2. Who does what

| Role | What you can do |
| --- | --- |
| **Website Team** | Create branches, push commits, and open PRs on the website and its `mth-*` function repositories |
| **Students** (everyone else) | Read the website repositories, and work normally in the team's other repositories |
| **Mentors** | Review PRs and help with problems |
| **Owners** | Approve and merge PRs, decide patch or minor, and manage access |

Ask an owner to add you to the Website Team if you need to push to the website repositories.

## 3. One-time setup

1. Install Git, and Node.js (for the local test server).
2. Clone the repository:
   ```sh
   git clone https://github.com/frc3748/website.git
   cd website
   ```
3. Sign in to GitHub in your browser, or install the GitHub CLI (`gh`) and run `gh auth login`.

## 4. Starting a change

### 4.1 Get the latest `master`

```sh
git checkout master
git pull origin master
```

### 4.2 Ask the owner: patch or minor?

The owner tells you which kind of change this is, before you start.

| Kind | Use for | Example version change |
| --- | --- | --- |
| **Patch** | A fix, a small content change, a new result, a typo | `v1.3.2` becomes `v1.3.3-dev` |
| **Minor** | A new feature or a new kind of page | `v1.3.2` becomes `v1.4.0-dev` |

The version ends in `-dev` for as long as the work is in progress.

### 4.3 Create the branch

Name the branch after **what the change does**, not after the version.

- All lowercase, words separated by hyphens: `resize-homepage-images`
- Start with a verb: `add`, `fix`, `update`, `remove`
- Short and specific, under about 40 characters
- No version numbers, no dates, no spaces, no underscores, no personal names

| Good | Not good |
| --- | --- |
| `fix-trip-page-typo` | `v1.3.3-dev` |
| `add-sponsor-logo` | `arya-changes` |
| `update-2027-game-page` | `Fix Stuff` |

```sh
git checkout -b resize-homepage-images
```

### 4.4 Bump the version first

Do this before any other change, so every build carries the new version.

1. In `assets/layout.js`, change `SITE_VERSION` (for example `'v1.3.3-dev'`).
2. In `README.md`, change the number in the line "currently `vX.Y.Z`".
3. Commit these two changes on their own and push the branch:
   ```sh
   git add -A
   git commit -m "v1.3.3-dev
   Created resize-homepage-images branch
   Bumped version to v1.3.3-dev"
   git push -u origin resize-homepage-images
   ```

The footer of every page shows `SITE_VERSION`, so the live site always tells you which version it is running.

## 5. Making and testing the change

1. Edit the files. Keep the change focused.
2. Run the site locally:
   ```sh
   npx serve .
   ```
   Open the address it prints, normally <http://localhost:3000/>. Don't open the `.html` files directly from disk. The navigation uses clean URLs and needs a server.
3. Check the pages you touched, on a wide window and a narrow one:
   - The page loads and nothing looks broken or stretched.
   - The navigation works, and the current page is highlighted.
   - The browser console (open developer tools) shows no errors.
   - The footer shows your `-dev` version.
   - Any link you added works.

**Links use clean URLs.** Write `/about`, not `about.html`. The home page is `/`. Keep the case of file names, such as `Sponsorship-opportunities`.

**Adding a new page.** Copy `template.html`, add the page to the navigation in `assets/layout.js`, add it to `sitemap.xml`, and add it to the page list in `README.md`.

## 6. Committing

Commit often, in small steps. Use this exact message format:

```
v1.3.3-dev
Resized the four home page images
Added width and height to the image tags
```

- **First line:** the current version, including `-dev`.
- **Following lines:** what you did, one line each, **with no blank lines** between them.
- Do not mention any AI tool, and do not add `Co-Authored-By` or any other trailer line.

Check what you are about to commit with `git status` and `git diff`, so you only commit what you meant to.

## 7. Opening the pull request

1. Push your branch:
   ```sh
   git push -u origin resize-homepage-images
   ```
2. Open the PR on GitHub (the "Compare & pull request" banner appears), or from the terminal:
   ```sh
   gh pr create --base master --draft \
     --title "v1.3.3-dev Resize home page images" \
     --body "Shrinks the home page images and adds width and height attributes."
   ```
3. **Title:** the version, then a short description, such as `v1.3.3-dev Resize home page images`.
4. **Description:** say what changed and how you tested it, one line each.
5. Start as a **draft**. When your testing is done, click **Ready for review** and tell an owner.

## 8. Review

- An owner reviews the PR and either approves it or asks for changes.
- To change something, make more commits on the **same branch** and push them. The PR updates itself.
- Pushing new commits removes an earlier approval, so the owner approves again after your last push.
- If `master` moved on while you were working and GitHub reports a conflict:
  ```sh
  git fetch origin
  git merge origin/master
  ```
  Fix the conflicts, commit, and push. If the conflict is in the version lines, keep your `-dev` version, unless `master` has caught up to or passed it. In that case, bump yours to the next version and tell the owner.

## 9. Merging and publishing (owners)

1. **Remove `-dev`.** On the branch, change `SITE_VERSION` and the README "currently" line to the release version (`v1.3.3`). Commit it as:
   ```
   v1.3.3
   Removed -dev suffix from the version for release
   ```
   and push.
2. **Merge** the PR with **Create a merge commit**. Do not squash and do not rebase.
3. **Wait about a minute.** Cloudflare builds and publishes `master` automatically.
4. **Check the live site** at <https://ragnarokrobotics.org/>: the footer shows the new version, and your change is there. Use a private window if you see the old page.
5. **Clean up.** Delete the merged branch on GitHub, then locally:
   ```sh
   git checkout master
   git pull origin master
   git branch -d resize-homepage-images
   ```

If the change doesn't appear, open the Cloudflare dashboard, go to Workers & Pages, choose `ragnarok-website`, and read the latest build log.

## 10. Rolling back

If a merged change breaks the site:

1. On the merged PR on GitHub, click **Revert**. This creates a new PR that undoes the change.
2. Get it approved and merged the same way as any other PR. The fix publishes automatically.
3. Alternatively, restore the previous Worker version from the Cloudflare dashboard while you prepare the fix.

## 11. Quick reference

```sh
git checkout master && git pull origin master      # start from the latest master
git checkout -b fix-trip-page-typo                 # new branch named for the change
# bump the version, commit, push -u
npx serve .                                        # test locally
git status                                         # see what changed
git add -A && git commit -m "v1.3.3-dev
Fixed a typo on the trip page"                     # commit with the version first
git push                                           # push more commits to the branch
gh pr create --base master --draft                 # open the PR
```

## 12. What not to touch without asking

- The cloud function URLs, reCAPTCHA keys, and anything about secrets or email routing. These are described in the Technical Guide.
- `wrangler.jsonc` and `.assetsignore`. They control what Cloudflare publishes, and the Worker name must stay `ragnarok-website`.
- `.github/CODEOWNERS` and the repository settings.
- DNS records in Cloudflare. The email records are required for the contact and order forms.

See `Ragnarok Robotics Website Technical Guide.md` for how the whole system works, and `README.md` for the page list.
