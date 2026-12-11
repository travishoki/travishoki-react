#!/bin/bash
# Build the current cover letter, and merge it with the tailored resume for
# the same application if one is already sitting in the same dated folder.
#
#   bash build/cover-letter-build.sh                    -> writes ../applications-master/<today>/travis-hoki-cover-letter-<today>.pdf
#   NAME=2026-09-01-Acme bash build/cover-letter-build.sh -> writes ../applications-custom/2026-09-01-Acme/travis-hoki-cover-letter-Acme-2026-09-01.pdf
#
# NAME should match the NAME used for the resume build (build.sh) for this
# same application, so both land in the same folder alongside each other. A
# NAME with a company suffix goes to ../applications-custom/<NAME>/ (local only,
# gitignored); a plain date goes to ../applications-master/<NAME>/. Reads ../content.js.
set -e
cd "$(dirname "$0")"
ROOT="$(cd .. && pwd)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

[ -f "$ROOT/content.js" ] || { echo "error: no content.js in $ROOT" >&2; exit 1; }

if ! SLUG="$(node -p "require('$ROOT/content.js').slug" 2>/dev/null)" || [ -z "$SLUG" ]; then
	echo "error: job-description.md is not filled in yet." >&2
	echo "       Put the company under '# Company Name' and the title under '## Role'." >&2
	exit 1
fi
COMPANY="$(node -p "require('$ROOT/content.js').company")"

NAME="${NAME:-$(date +%F)}"
if [[ "$NAME" =~ ^[0-9]{4}-[0-9]{2}(-[0-9]{2})?$ ]]; then
	OUT_DIR="$ROOT/applications-master/$NAME"
else
	OUT_DIR="$ROOT/applications-custom/$NAME"
fi
# Same file naming as build.sh: company before the date for company builds.
if [[ "$NAME" =~ ^([0-9]{4}-[0-9]{2}-[0-9]{2})-(.+)$ ]]; then
	FILE_TAG="${BASH_REMATCH[2]}-${BASH_REMATCH[1]}"
else
	FILE_TAG="$NAME"
fi
BASE="travis-hoki-cover-letter-${FILE_TAG}"
mkdir -p "$OUT_DIR"

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

node cover-letter-build-html.js "$ROOT/content.js" "$TMP/$BASE.html"
"$CHROME" --headless --disable-gpu --no-pdf-header-footer \
	--print-to-pdf="$OUT_DIR/$BASE.pdf" "file://$TMP/$BASE.html" 2>/dev/null

if command -v exiftool >/dev/null 2>&1; then
	exiftool -overwrite_original -q \
		-Title="Travis Hoki - Cover Letter - $COMPANY" \
		-Author="Travis Hoki" "$OUT_DIR/$BASE.pdf"
fi

echo "Built $NAME/$BASE.pdf  ($COMPANY)"

# If exactly one resume PDF already sits in the same folder, merge cover
# letter + resume into one combined application PDF automatically.
shopt -s nullglob
RESUME_PDFS=("$OUT_DIR"/travis-hoki-resume-*.pdf)
shopt -u nullglob
if [ "${#RESUME_PDFS[@]}" -eq 1 ]; then
	APP="$OUT_DIR/travis-hoki-application-${FILE_TAG}.pdf"
	node merge-pdf.js "$OUT_DIR/$BASE.pdf" "${RESUME_PDFS[0]}" "$APP" "$COMPANY"
	echo "Built $NAME/$(basename "$APP")"
	open -a "Google Chrome" "$APP" || echo "note: could not open $APP in Chrome." >&2
elif [ "${#RESUME_PDFS[@]}" -eq 0 ]; then
	echo "note: no resume PDF found in $NAME/ yet, skipped the combined application PDF." >&2
else
	echo "note: multiple resume PDFs found in $NAME/, skipped the combined application PDF (ambiguous which to use)." >&2
fi
