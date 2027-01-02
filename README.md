# Letters for You 3.0

## Deploy
1. Back up the repository (Code > Download ZIP).
2. Add file > Upload files. Drag in index.html, editor.html, style.css, README.md and the assets folder (letter.js is inside assets). Use a computer so the folder is kept.
3. Do NOT delete or replace letters.json or the images folder.
4. Commit. Wait 1–2 minutes, then hard-refresh the live site.

## Token
Fine-grained token, this repository only, Contents: Read and write. It is typed each time and never saved.

## Privacy limits
- letters.json and images/ are public to anyone who has the URL, and the repository history. noindex is not access control.
- No client-side code, CSS or .env file can make them confidential.
- Deleting a letter or removing a picture does not delete the image file or Git history.
- Drafts (text only) and unsent replies are kept in that browser. Do not use a shared computer.

## Data
New optional fields: closing, signature, publishedAt, updatedAt. Old letters still load.

## Fonts and images
Old English Text MT is used if installed, otherwise UnifrakturMaguntia (Google Fonts).
Confirm you have the right to use the wallpaper and paper images before citing the site in research.

## 3.0 changes
- Sealed-envelope archive, quick note, opening animation, block editor, safe formatting, seals.
- Upload the whole assets folder (new: envelope.js, moon.svg).
- Editing an old letter adds "blocks"; its original body and images stay in letters.json.
- Last opened is stored per device. Comments: next update.
- Image drafts are not saved; re-add unpublished pictures after a refresh.
