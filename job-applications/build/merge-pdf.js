// Merges a cover letter PDF and a resume PDF into one file, cover letter
// first, for applications that only accept a single upload.
//
//   node merge-pdf.js <cover-letter.pdf> <resume.pdf> <out.pdf> [company]
//
// The two source PDFs are stamped with their own /Title and /Author by the
// build scripts, but copyPages() carries page content only, not document
// metadata, so the merged file would otherwise be born with both fields
// empty. This is the file most applications actually upload, and some ATS and
// every file manager read those fields, so it gets stamped here. Setting it
// through pdf-lib rather than exiftool afterwards means it does not depend on
// exiftool being installed, which the shell scripts treat as optional.
const fs = require('fs');
const path = require('path');
const { PDFDocument } = require('pdf-lib');

const profile = require('../shared/profile.js');

async function main() {
	const [, , coverPath, resumePath, outPath, company] = process.argv;
	if (!coverPath || !resumePath || !outPath) {
		console.error('usage: node merge-pdf.js <cover-letter.pdf> <resume.pdf> <out.pdf> [company]');
		process.exit(1);
	}

	const out = await PDFDocument.create();
	for (const src of [coverPath, resumePath]) {
		const doc = await PDFDocument.load(fs.readFileSync(path.resolve(src)));
		const pages = await out.copyPages(doc, doc.getPageIndices());
		pages.forEach((p) => out.addPage(p));
	}

	// Name comes from shared/profile.js so it tracks the resume and letters.
	out.setTitle(`${profile.name} - Application${company ? ` - ${company}` : ''}`);
	out.setAuthor(profile.name);

	fs.writeFileSync(path.resolve(outPath), await out.save());
	console.log('wrote ' + outPath);
}

main();
