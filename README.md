1. Add, update, or delete files in the `Notes` folder
2. Open the `DSA-Notes` folder and open a terminal in it, then run: `npm run update`
3. Wait for it to finish — it regenerates `notes.json`, commits the changes, and pushes to GitHub automatically
4. GitHub Pages auto-deploys the update within ~1 minute at: https://vivek-gohel.github.io/DSA-Notes/

If this folder is ever lost or wiped, recover everything with:
`git clone https://github.com/Vivek-Gohel/DSA-Notes.git`
then `npm install` to restore dependencies.