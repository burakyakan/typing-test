# ⌨️ Typing Test

A fast, minimalist typing speed and accuracy test built with HTML, CSS, and vanilla JavaScript. Features English quotes and random words modes, real-time character tracking, detailed Net/Raw WPM results, dark/light themes, and persistent user preferences across desktop and mobile devices.

🔗 **Live Site:** [typingtest.yakan.dev](https://typingtest.yakan.dev)

![Typing Test Preview](./preview.png)

## ✨ Features

- **Multiple Test Modes:** Switch between `Quotes` and `Random Words` (30-word sets) with selectable timer durations persisted in `localStorage`.
- **Real-Time Tracking & Metrics:** Instant character-level correctness highlighting, smart backspace navigation (including `Ctrl/Cmd + Backspace` word deletion), and detailed post-test **Net WPM**, **Raw WPM**, and accuracy breakdown.
- **Cross-Device Input Handling:** Timer triggers reliably via the `input` event (supporting both physical keyboards and mobile/iPad virtual keyboards), with automatic `scrollIntoView` caret tracking when lines wrap.
- **Dark & Light Themes:** Smooth theme switching with persistent preference storage and synced browser `theme-color` meta tags.
- **Fast & Lightweight:** Uses `DOMContentLoaded` for immediate initialization and clean local JSON fetching without heavy frameworks.
- **SEO & PWA Ready:** Configured with OpenGraph/Twitter meta tags, Web App Manifest, custom 404 fallback, and HTTP security headers.

## 🛠️ Tech Stack

- **Core:** HTML, CSS, JavaScript
- **Data:** Local JSON datasets (`english.json`, `english_1k.json`)
- **Effects:** `confetti.js`
- **Deployment:** Vercel
- **Analytics:** Vercel Analytics

## 📁 Project Structure

```text
typing-test/
├── data/
│   ├── quotes/
│   │   └── english.json               # Quote dataset
│   └── words/
│       └── english_1k.json            # Common English words dataset
├── 404.html                           # Custom 404 fallback page
├── apple-touch-icon.png               # iOS home screen icon (180x180)
├── favicon.ico                        # Legacy favicon
├── icon-192.png                       # PWA icon for Android/desktop (192x192)
├── icon-512.png                       # PWA splash & install icon (512x512)
├── index.html                         # Main app markup, SEO meta tags & OpenGraph
├── LICENSE                            # MIT License
├── og-image.png                       # Open Graph preview image
├── preview.png                        # README preview image
├── README.md                          # Project documentation
├── robots.txt                         # Search engine crawler rules
├── script.js                          # Typing logic, timer, WPM calculation & theme toggle
├── site.webmanifest                   # PWA manifest
├── sitemap.xml                        # XML sitemap for SEO
├── style.css                          # Minimalist styling and dark/light theme variables
└── vercel.json                        # Routing and HTTP security headers
```

## 🚀 Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/burakyakan/typing-test.git
   cd typing-test
   ```
2. **Run locally**

Open `index.html` with a local development server (such as VS Code Live Server) or run:

   ```bash
   npx serve .
   ```

## 📄 License

[MIT License](./LICENSE), © 2026 Burak Yakan - [yakan.dev](https://yakan.dev)

Word and quote datasets (`english_1k.json`, `english.json`) are sourced from [Monkeytype](https://github.com/monkeytypegame/monkeytype).

## 🌐 Check Out My Other Projects

- **Personal Portfolio** *(Next.js, TypeScript & Tailwind CSS)* · [GitHub](https://github.com/burakyakan/yakan.dev) | [Live Site](https://yakan.dev/)
- **Kanban Board** *(React, TypeScript & Tailwind CSS)* · [GitHub](https://github.com/burakyakan/kanban-board) | [Live Site](https://kanban.yakan.dev/)
- **E-Commerce Storefront** *(React, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/react-ecommerce-app) | [Live Site](https://biraziburada.yakan.dev/)
- **Currency Converter** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/currency-converter-app) | [Live Site](https://currency.yakan.dev/)
- **Weather Forecast** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/weather-app) | [Live Site](https://weather.yakan.dev/)

## 🤝 Let's Connect

**[yakan.dev](https://yakan.dev)** • **[GitHub](https://github.com/burakyakan)** • **[LinkedIn](https://linkedin.com/in/burakyakan)** • **[burak@yakan.dev](mailto:burak@yakan.dev)**