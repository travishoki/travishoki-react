# job-applications/

A self-contained Node project inside the React repo that generates the ATS resume and
cover letters. It has its own `package.json` and `node_modules` (`npm install --prefix
job-applications/build` once per checkout), is excluded from ESLint, and nothing in
`src/` imports from it. The root `CLAUDE.md` conventions about React, SCSS modules, and
Jest do not apply in here.

`build/resume.content.js` is the single source of truth; `build-docx.js` and
`build-html.js` consume it so the `.docx` and `.pdf` can never drift, and headless Chrome
prints the HTML to PDF. **Never edit a generated `.docx` or `.pdf`, and never edit an
existing dated output folder.** Edit the content file and rebuild into a new dated folder.

Cover letters and resumes are merged into one combined PDF by default; `build/merge-pdf.js`
stamps the merged file's `/Title` and `/Author` from `shared/profile.js`, because
pdf-lib's `copyPages()` carries page content only, not document metadata.

See `README.md` in this directory for the full workflow, including per-application
tailoring and a Gotchas list. It is thorough; read it before touching anything in here.
