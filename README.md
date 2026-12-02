# 👗 StyleSync
### *Your Style. Your Rules.*

> A personal AI-stylist web app: upload your clothes, pick an occasion, and get outfit combinations built from pieces you already own.

---

## ✨ Features

- **My Wardrobe**: upload JPG/PNG/WEBP photos (auto-resized, max 5 MB each). Items are saved in your browser, so they're still there after a refresh.
- **Smart categories**: each item is tagged (Top, Bottom, Dress, Outerwear, Shoes, Accessory), guessed from the file name and editable.
- **Occasion styling**: College, Party, Date Night or Vacation, each with its own styling tips.
- **Outfit generator**: builds a full look (dress, or top + bottom, plus outerwear, shoes and accessory when you have them) and lets you shuffle for a new one.
- **Lookbook**: save looks you love and revisit them under *Inspiration*.
- **Colour theme**: dark blue background, teal text and orange accents, with a toggle for a light variant (your choice is remembered).
- Responsive and keyboard/screen-reader friendly.

> Your photos never leave your device. Everything is stored in `localStorage`.

## 🛠️ Built With

HTML5 · CSS3 (custom properties) · Vanilla JavaScript · Google Fonts (Playfair Display, DM Sans). No build step, no dependencies.

## 📂 Project Structure

```
StyleSync/
├── index.html
├── css/
│   ├── style.css        # Base styles + light/dark theme
│   └── design.css       # Visual design layer (gradients, animations)
├── js/
│   ├── aesthetics.js    # Find-your-aesthetic chips
│   ├── reveal.js        # Scroll animations
│   ├── data.js          # Occasions, categories, styling tips
│   └── script.js        # Wardrobe, generator, lookbook, theme
├── assets/favicon.svg
├── .github/workflows/pages.yml   # Auto-deploy to GitHub Pages
├── package.json
└── README.md
```

## 🚀 Getting Started

```bash
git clone https://github.com/<your-username>/StyleSync.git
cd StyleSync

# Option 1: just open index.html in your browser
# Option 2: run a local server
npm start
```

### Deploy on GitHub Pages
Push to `main`, then in the repo go to **Settings → Pages → Source: GitHub Actions**. The included workflow publishes the site automatically.

## 🗺️ Roadmap

- [ ] Real AI styling suggestions (colour matching, trends)
- [ ] Weather-based outfit picks
- [ ] Background removal for clothing photos
- [ ] Export / import wardrobe
- [ ] Flutter mobile version

## 📄 License

Private project. Not open for redistribution.

---

*StyleSync: made for every version of you.* 👗
