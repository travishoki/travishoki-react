# Job Applications

Resume and cover letter, generated from content files so the `.docx` and
`.pdf` can never drift apart. Only the **master** resume is versioned in git;
everything for a single application stays local.

## Layout

```
travishoki-react/
└── job-applications/
    ├── build/                          tooling + master content (versioned)
    │   ├── resume.content.js           master resume copy
    │   ├── build-docx.js               resume content -> .docx
    │   ├── build-html.js               resume content -> print-ready .html
    │   ├── build.sh                    build the resume .docx + .pdf
    │   ├── sync-public.sh              newest plain-dated resume -> site public/ dir
    │   ├── cover-letter-build-html.js  cover letter content -> print-ready .html
    │   ├── cover-letter-build.sh       build the cover letter .pdf (+ combined PDF)
    │   ├── merge-pdf.js                concatenate cover letter + resume into one PDF
    │   ├── job-description.js          parses job-description.md
    │   ├── reset.sh                    clear the desk for the next cover letter
    │   ├── _template.content.js        starter cover-letter content
    │   └── _job-description.md         the blank job-description.md form
    ├── shared/
    │   └── profile.js                  identity (name, contact) shared by both
    ├── content.js                      the working cover letter    (gitignored)
    ├── job-description.md              paste the posting here      (gitignored)
    ├── applications-master/            MASTER resumes (versioned)
    │   └── 2026-06-25/                 plain dated, never edited in place
    └── applications-custom/            LOCAL ONLY, gitignored: nothing in here is versioned
        └── 2026-08-27-Acme/            one job application, everything together
            ├── resume.content.acme.js          the tailored resume source
            ├── travis-hoki-resume-Acme-2026-08-27.docx
            ├── travis-hoki-resume-Acme-2026-08-27.pdf
            ├── travis-hoki-cover-letter-Acme-2026-08-27.pdf
            └── travis-hoki-application-Acme-2026-08-27.pdf   (cover letter + resume, one PDF)
```

The build scripts decide where output goes from `NAME`: a plain date
(`2026-11-22`) is a master version and goes to `job-applications/applications-master/<date>/`; a
name with a company suffix (`2026-11-22-Acme`) goes to
`job-applications/applications-custom/<name>/`. Because `applications-custom/` is gitignored,
back it up separately if you want a copy outside this machine.

## Setup

The builders depend on `docx` (resume) and `pdf-lib` (merging), and
`node_modules/` is not tracked, so install once per checkout:

```bash
npm install --prefix job-applications/build
```

Nothing else in the repo depends on this. It is separate from the app's own
`package.json`, and the app's tooling never scans `job-applications/`.

## Revising the master resume

Edit `build/resume.content.js`, then:

```bash
bash build/build.sh
```

That writes `travis-hoki-resume-<today>.{docx,pdf}` into `../applications-master/<today>/`,
creating the folder if needed. Older dated folders are history and are
never modified. Build a specific date with `DATE=2026-09-01 bash build/build.sh`.

## Building one job application (resume + cover letter)

1. **Tailor the resume.** Copy `build/resume.content.js` to
   `applications-custom/<NAME>/resume.content.<company>.js` (create the folder
   first, and never edit the master; in the copy, change the `require` to
   `'../../shared/profile.js'`), so the source lives beside the PDFs it
   produces, and make
   minimal, honest edits, usually just the summary, sometimes a skills line
   or a project reorder. Re-read the current `resume.content.js` fresh
   before branching; don't reuse an old copy, since the master may have
   been edited directly since the last tailored file was made.

2. **Build the resume** with `NAME` (prefixed with the date, so it still
   sorts chronologically) and `CONTENT_FILE` pointing at the tailored module:

   ```bash
   NAME=2026-09-01-Acme CONTENT_FILE=../applications-custom/2026-09-01-Acme/resume.content.acme.js bash build/build.sh
   ```

3. **Write the cover letter.** Fill in `job-description.md` (`# Company
   Name`, `## Role`, `## Hiring Manager`, `## Posting`, `reset.sh` drops a
   blank copy) and write `content.js` (`intro`, `sections` of
   `{heading, body}`, `closing`) against the real resume content.

4. **Build the cover letter with the same `NAME`** used for the resume, so
   both land in the same folder:

   ```bash
   NAME=2026-09-01-Acme bash build/cover-letter-build.sh
   ```

   This also **automatically produces the combined application PDF**
   (`travis-hoki-application-<Company>-<date>.pdf`, cover letter first, then resume)
   whenever exactly one resume PDF is already sitting in that folder, and
   opens that combined PDF in Google Chrome for review. Always
   deliver all three files (resume, cover letter, combined) for a job
   application, most application forms only accept one upload and have no
   separate cover-letter field.

File names put the company before the date, so a recruiter sees the company
first: `NAME=2026-09-01-Acme` gives `travis-hoki-resume-Acme-2026-09-01.pdf`,
`travis-hoki-cover-letter-Acme-2026-09-01.pdf` and
`travis-hoki-application-Acme-2026-09-01.pdf`, so all three files in a folder
pair together at a glance. The folder keeps the date first so folders sort
chronologically, and plain-dated master builds are unchanged. The company
slug parsed from `job-description.md` is only used for the PDF's internal
title metadata and the `${company}` interpolation in section headings, not
for filenames.

## Publishing the resume to the site

```bash
bash build/sync-public.sh
```

Copies the **newest plain-dated** folder's resume files into the site's
`public/` dir as `travis-hoki-resume.pdf` and `travis-hoki-resume.docx`. The
names are deliberately undated so the CDN URL never changes. Company-tailored
folders (`YYYY-MM-DD-CompanyName`) live in the gitignored `applications-custom/`
folder, so a one-off tailored resume never gets synced to the public site by
accident.

`job-applications/` lives inside the `travishoki-react` repo, so `public/` is
found automatically. Override with `SITE=/other/checkout` if needed.

`yarn build` runs this automatically, before Vite, so `public/` and `dist/`
always ship the newest resume. Run it on its own with `yarn resume:sync`.

## Gotchas

Things that have caught people out, including me. Each one is cheap to avoid and
annoying to debug.

- **Checking the combined PDF's page count needs pdf-lib, not grep.** The two
  Chrome-printed PDFs can be counted by parsing `/Kids`, but `merge-pdf.js` writes
  the combined file through pdf-lib, which emits cross-reference and object streams.
  Grepping it for `/Kids`, `/Count` or `/Type /Page` returns **0 rather than an
  error**, so a perfectly good 3-page file looks empty. Since this is the file most
  applications actually upload, use:

  ```bash
  node -e "const{PDFDocument}=require('./build/node_modules/pdf-lib');const fs=require('fs');
  PDFDocument.load(fs.readFileSync(process.argv[1])).then(d=>console.log(d.getPageCount()))" <file.pdf>
  ```

- **`reset.sh` hands you a finished letter, not a skeleton.** `_template.content.js`
  is a complete ClassDojo letter, and its intro and all three section bodies name
  ClassDojo in prose. The headings interpolate `${company}` and so correct themselves,
  which is what makes a half-edited file dangerous: the result is addressed to the
  right company and praises the wrong one. Replace every body string. The template also
  says "fourteen years" where `resume.content.js` says "15+ years", so editing it
  lightly ships a number that contradicts the resume stapled to it.

- **`CONTENT_FILE` is relative to `build/`, not to your shell.** `build.sh` cds to its
  own directory first, which is why the tailored-resume example starts with `../` even
  when the command is run from elsewhere. Constructing that path by reasoning from your
  current directory gives a confusing module-not-found.

- **`NAME` takes no spaces.** It becomes every output filename, and `build.sh`'s regex
  on it is what decides master versus custom. Use `2026-12-01-NimbusTransit` or
  `2026-12-01-nimbus-transit`, never `2026-12-01-Nimbus Transit`.

- **A future-dated master folder hijacks publishing.** `sync-public.sh` takes the
  lexically newest plain-dated folder and assumes that is the most recent. If a folder
  dated ahead of today exists, a fresh `build.sh` writes `<today>/` and `sync-public.sh`
  keeps publishing the future-dated one. Compare `ls applications-master | tail -3`
  against `date +%F` before trusting a publish.

- **The letter source is not preserved; the resume source is.** The tailored resume
  lives in the dated folder beside its output, but the letter is written in
  `content.js`, which the next `reset.sh` overwrites. To keep the letter text as a
  record, copy `content.js` into the application folder before starting the next one.

- **`nvm use` does nothing from a script or an agent's shell.** nvm is a shell
  function, not a binary. Check `node -v` reads 22.x and switch it interactively if
  not.

- **Decoded PDF text runs words together at line breaks.** Verifying the ATS text
  layer means decoding through the embedded ToUnicode CMaps, because Chrome subsets
  its fonts and hex-encodes the strings. The decoded output has no separator where
  lines broke, so `the frontend` and `accessibility work` come back as
  `frontendaccessibility`. Match short phrases within a single line or you will think
  the build dropped text that is present.

## Notes

- The `travishoki-react` repo tracks only the master: the tooling in `build/`
  and the plain-dated resume folders (`.docx` and `.pdf`). Per-application
  folders and tailored sources live in `applications-custom/`, which is gitignored,
  so they exist on this machine only. Earlier per-application folders are still
  in git history from before this change.
- The PDF is produced by headless Chrome printing the generated HTML.
- Target resume length is 2 pages; the layout is tuned so it just fits.
  Adding ~4 lines of content tips it to 3. The cover letter should be 1 page.
  Nothing enforces either, so check: a letter that spills leaves a second page
  holding only the signature block. At the current styles, roughly 400 words of
  body across three headings fills the page and roughly 460 spills, so a first
  draft usually needs a trim-and-rebuild pass or two.
- `cover-letter-build-html.js` supports a section's `body` as either a
  string or an array of paragraphs, for a second paragraph (e.g. a
  location/logistics note) without paying for a new heading's vertical space.
- Identity (name, title, contact) comes from `shared/profile.js`, shared by
  the resume and every cover letter. Change it once and both rebuild correctly.
  `merge-pdf.js` reads the name from there too, for the combined PDF's `/Author`.
- Section headings in the cover letter interpolate `company`, so "Why I
  think X is awesome!" fills itself in from `job-description.md`.
- Letters are ATS-friendly by construction: single column, no images, real
  text layer, Arial, and a header matching the resume.
- `job-applications/` (this whole directory) is in `.eslintignore`: it's
  standalone Node build tooling, not application source, and the docx
  builders' option objects read better in semantic order than the app's
  `sort-keys` convention would allow.
