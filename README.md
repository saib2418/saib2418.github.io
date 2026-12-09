# saib2418.github.io

My personal site. Live at https://saib2418.github.io

Everything can be edited right on github.com, no code editor needed. Changes go live a minute or two after you commit.

## Add photos
1. Open the `photos` folder on GitHub (or `photos/film`, `photos/crafts`).
2. Click **Add file → Upload files** and drag your pictures in.
3. Name them exactly as listed in `photos/README.md` (rename on your computer first, e.g. `01.jpg`).
4. Click **Commit changes**.

Tip: keep each photo under ~1 MB. On a Mac, Preview → Tools → Adjust Size → width 1600 works well.

## Change the featured YouTube vlog
1. Open `index.html` and click the pencil icon.
2. Search (Cmd+F) for `data-youtube-id=""`.
3. Paste the video ID between the quotes. The ID is the part after `v=` in the link:
   `youtube.com/watch?v=`**`dQw4w9WgXcQ`** → `data-youtube-id="dQw4w9WgXcQ"`
4. Also replace `[video title]` just below it.
5. Click **Commit changes**.

## Change text or links
In `index.html`, search for the words you want to change and type over them. Anything in `[brackets]` is still a placeholder:
- `[your email]` (appears twice in the footer line)
- `[city], [country]` on the film tab
- `[dates]` for Red Bull on the experience tab
- the YouTube and Goodreads links near the top (`https://www.youtube.com/`, `https://www.goodreads.com/`)

## Add an experience item
In `index.html`, find the `EXPERIENCE` section, copy one whole `<details> … </details>` block, paste it where you want it, and edit the words. To give it a logo, upload a square image to `logos/` and point `src="logos/your-file.png"` at it.

## Files
- `index.html`: all the words, photos and links
- `site.css`: colors, fonts and layout (the pink accent is `--accent` at the top)
- `site.js`: tabs, scroll fade-ins, and the YouTube player
- `old/`: the previous version of the site, kept for reference
