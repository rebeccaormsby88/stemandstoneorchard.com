# Stem & Stone Orchard website

A static, responsive website ready for GitHub Pages.

## Pages
- `index.html` — current harvest, price, hours, directions and weekly update
- `about.html` — Rebecca's story and What We Grow
- `visit.html` — directions, hours and contact information

## Updating current information
In `index.html`, search for these comments:
- `CURRENT HARVEST`
- `THIS WEEK AT THE ORCHARD`

The site uses only the original logo and photographs supplied by Stem & Stone Orchard. Images are cropped by CSS but not replaced or altered.

## Publish with GitHub Pages
1. Upload all files and folders to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)`, then save.

## Orchard Journal
- `journal.html` lists published Jekyll posts newest first. The first story is featured, and category filters appear as the journal grows.
- Each article has its own URL, with a template in `_layouts/journal-article.html`.
- The existing welcome story has been migrated as an undated article. Its old link, `journal.html#welcome-to-the-journal`, still points to its card.
- In [Pages CMS](https://app.pagescms.org/), sign in with GitHub, authorize only this repository, select the appropriate branch, and open **Orchard Journal**. Create or edit a story, add a cover image and description, pick a category/date, and write in the visual editor.
- Leave **Publish on the website** off while editing; switch it on and save when ready. The repository is public, so saved drafts are not confidential; keep sensitive drafts outside it. After release, saving a published article on the production branch triggers the existing GitHub Pages build.
- Review the live article before sharing its link in Brevo. Publishing requires a successful GitHub Pages build as well as CMS authorization.
- After launch use `main` for journal updates; use a separate feature branch for code changes. Verify the GitHub Pages source, build, layout, filters, signup and contact flows before merging. Never switch the production Pages source to a test branch.
- Photos uploaded in the editor live in `journal-images/`. The first cover uses the original orchard photograph.

## Guest list and contact forms
- The guest list popup is shared by all pages via `signup-popup.html` and `signup-popup.js`. It embeds the Brevo-hosted Recipe for the signup form, loading the frame only when the popup opens.
- Change the form appearance, fields and messages in Brevo. Keep the same published form URL; if you replace the form with a different one, update both the iframe and fallback link in `signup-popup.html`.
- Footer guest-list links and journal signup buttons open the popup in place. The homepage automatically opens it unless it has been dismissed in the last 30 days. The hosted iframe handles success/confirmation itself; the parent site cannot inspect cross-origin submission, so it does not detect success separately. The close button dismisses the popup, and an alternate direct form link is available.
- Updates to the Brevo recipe email automation are managed in Brevo. Verify the correct trigger, consent and a real test subscription/recipe email with an authorized test address.
- Contact Us submits to Formspree using AJAX and shows success on the same page. Marketing opt-in is recorded in Formspree, NOT automatically sent to Brevo.
- `emailconfirm.html` remains available for any configured confirmation redirect. Test using the deployed HTTPS website rather than double-clicking `index.html`.
