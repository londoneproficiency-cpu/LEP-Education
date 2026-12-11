# London English Proficiency (LEP) — Official Website

Static HTML, CSS, and JavaScript website for **London English Proficiency (LEP)** (*Esto Quod Es*). Ready to open locally or deploy directly to **GitHub Pages** with zero build tools required.

## Project Structure

```text
lep-website/
├── .nojekyll
├── index.html
├── README.md
├── assets/
│   └── images/
│       ├── lep-logo.jpg
│       └── lep-accreditations.png
├── scripts/
│   └── main.js
└── styles/
    └── main.css
```

## Deploying to GitHub Pages

1. Create a new repository on GitHub (for example, `lep-website`).
2. Upload all files and folders inside `lep-website/` (or initialize Git and push):
   ```bash
   git init
   git add .
   git commit -m "Initial LEP website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/lep-website.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
5. Your live website will be published at `https://<your-username>.github.io/lep-website/`.
