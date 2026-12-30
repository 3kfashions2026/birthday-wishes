# Happy Birthday, Ladduu ❤️ — Spider-Man Birthday Universe

A cinematic, responsive Spider-Man-themed birthday website with 18 interactive chapters, per-page backgrounds, a Love Letter with typewriter animation, a 4-reel "Our Story in Motion" modal video player, a 10-photo fullscreen lightbox gallery, animated gifts, an interactive love quiz, and persistent background music.

## Project Structure

```
spider-man-birthday-website/
├── index.html
├── customizer.html
├── style.css
├── script.js
├── README.md
└── media/
    ├── background-video.mp4
    ├── music.mp3
    ├── backgrounds/
    │   └── page1-video.mp4
    ├── music/
    ├── photos/
    │   ├── hero-poster.jpg
    │   ├── photo1.jpg ... photo8.jpg
    │   └── video-poster.jpg
    ├── stickers/
    └── videos/
        ├── memory1.mp4
        ├── memory2.mp4
        └── memory3.mp4
```

## Easy Gallery / File Uploader (`customizer.html`)

Open `customizer.html` in your browser (or click **🎨 Upload Media** inside the **1–18 Chapters** menu) to upload background photos, background videos, gallery photos, memory videos, and music directly from your phone gallery or computer files. Uploads are saved locally in IndexedDB and appear immediately when you open `index.html`.

## Quick Customization (Inside `script.js`)

Open `script.js` and edit `SITE_CONFIG` at the top of the file:

- **Password & Song**: Edit `SITE_CONFIG.password` (default: `"ladduu"`) and `SITE_CONFIG.musicFile`.
- **Rename Any of the 18 Sections**: Edit `title` and `subtitle` inside `SITE_CONFIG.sections`.
- **Change Individual Page Backgrounds**: Each item in `SITE_CONFIG.sections` has its own `background` object supporting `"video"`, `"image"`, `"slideshow"`, or `"gradient"`.
- **Memory Videos (Section 4)**: Edit `SITE_CONFIG.memoryVideos`. Drop a 4th video at `media/videos/memory4.mp4` and set `isPlaceholder: false`.
- **Love Letter (Section 5)**: Edit `SITE_CONFIG.letter.body` and `SITE_CONFIG.letter.signature`.
- **Photo Gallery (Section 7)**: Replace `media/photos/photo1.jpg`–`photo8.jpg`, `hero-poster.jpg`, and `video-poster.jpg` keeping the same filenames (or update `SITE_CONFIG.galleryPhotos`).
- **Gifts (Section 12)**: Add or edit entries in `SITE_CONFIG.gifts`.
- **Cute Questions (Section 13)**: Edit `SITE_CONFIG.questions`.

## Running Locally with VS Code Live Server

1. Open this folder in VS Code.
2. Install the **Live Server** extension (`ritwickdey.LiveServer`).
3. Right-click `index.html` → **Open with Live Server**.

## Publishing on GitHub Pages

1. Push this repository (with `index.html`, `style.css`, `script.js`, and `media/` at the root) to GitHub on the `main` branch.
2. Go to **Repository → Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. The workflow in `.github/workflows/pages.yml` deploys the site automatically after pushes to `main`. Check the **Actions** tab for deployment status.
5. Note: GitHub has a 100 MB per-file limit (keep videos compressed in H.264 MP4 format).
