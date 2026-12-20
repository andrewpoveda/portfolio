# Andrew Poveda

Open this folder in VS Code. Use Node 22 or newer and run npm ci once.

## Publish a thought

1. Keep private notes in drafts/ locally. Everything committed here is public.
2. Create writing/2026-12-19-first-note.md using today's date and your own lowercase slug. Start with a title, then a blank line and your text.

       # a thought on the walk home

       This first line also becomes the preview.

3. Save. In Source Control stage the file, type a commit message and choose Commit & Push on main. Once linked, Vercel rebuilds the archive and the individual page on every push. A local commit alone stays on your computer.

Run npm run dev with Python 3 installed and open http://localhost:4173. Run npm run build after edits and refresh. Files starting with _ are skipped on the site but remain public on GitHub.

Edit profile.json for the introduction and ordered project links. Vercel uses vercel.json to serve dist.
In Markdown, type thought and press Control+Space to insert the post template.
