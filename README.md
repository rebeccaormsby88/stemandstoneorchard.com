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
- During development use the redesign branch, not `main`. Verify the GitHub Pages source, build, layout, filters, signup and contact flows before merging. Never switch the production Pages source to a test branch.
- Photos uploaded in the editor live in `journal-images/`. The first cover uses the original orchard photograph.

## October 2026: forms and popup fixes
- The guest-list popup is shared across all pages via `signup-popup.html` and `signup-popup.js`. Do not upload only HTML pages; include these files and `brevo-config.js`/`brevo-form.css`.
- Footer guest-list links and the journal signup button open the popup in place. The homepage also shows it automatically if not dismissed in the last 30 days.
- The updated Brevo form is sourced from the supplied October 20 HTML. Its success message stays in the popup when Brevo's embedded script reports success.
- Contact Us submits to Formspree using AJAX and shows success on the same page. Marketing opt-in is recorded in Formspree, NOT automatically sent to Brevo.
- `emailconfirm.html` prevents a missing-page 404 on the production domain, but if Brevo has a redirect configured it can still navigate away from the popup. In Brevo's form settings, select the built-in/in-form success message rather than a custom redirect if you want the message to stay in the popup. If double opt-in is enabled, retain the email confirmation step.
- Test on an HTTP(S) preview (Netlify), not by double-clicking `index.html`, because the popup template is fetched by JavaScript.
- Do not merge until the signup submission, confirmation workflow and contact delivery are tested.
