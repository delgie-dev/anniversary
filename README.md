# Our 2nd Anniversary Website ❤️
Made by Reginald for his Strong Woman. Plain HTML, CSS and JavaScript. No backend, no cost.

## Customise
Open `script.js`. Everything editable sits in the `CONFIG` block at the top: names, dates, timeline, captions, reasons, letter and final words.

## Replace a photo
1. Put your picture in `assets/images/` (JPG, ideally under 1200px wide).
2. In `CONFIG.photos`, change the `src` (e.g. `assets/images/our-trip.jpg`) and the `caption`.
3. To add more photos, copy a line in the list. Keep paths relative, with no leading `/`. File names are case-sensitive on GitHub Pages.

## Add music
Put an MP3 in `assets/music/` named `our-song.mp3` (or change `CONFIG.music`). Music is off by default; the ♪ button top-right plays and pauses it. Only use music you have the right to use.

## Preview locally
Double-click `index.html`, or for a proper test run `python3 -m http.server 8000` in this folder and open http://localhost:8000.

## Publish on GitHub Pages
1. Create a free account at github.com (username: delgie-dev works), click **New repository**, name it `anniversary`, keep it Public, and create it.
2. Click **uploading an existing file**, drag in everything inside this folder (`index.html`, `style.css`, `script.js`, `README.md` and the `assets` folder), then **Commit changes**.
3. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After about a minute your link appears: `https://delgie-dev.github.io/anniversary/`. Open it on your phone, then send it to her.
