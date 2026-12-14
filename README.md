<div align="center">

# 🎁 A Birthday Gift For You

**A little corner of the internet, made for one person.**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

[Experience](#-the-experience) · [Quick start](#-quick-start) · [Personalise](#-make-it-yours) · [Deploy](#-deploy-on-vercel) · [Privacy](#-privacy)

</div>

---

## ✨ Overview

A mobile-first, single-page birthday website filled with memories, letters, games and surprises. It is fully static: no backend, database, login or API keys.

## 💝 The experience

| # | Section | What happens |
|:-:|---|---|
| 1 | **Gift box** | A tap unwraps the site and starts the music |
| 2 | **Birthday hero** | Confetti and a countdown on India time |
| 3 | **Cake** | Blow out each candle, then make a wish |
| 4 | **Love counter** | Time together, down to the second |
| 5 | **Our story** | A timeline of moments |
| 6 | **Memory wall** | Swipeable polaroid gallery |
| 7 | **Reasons I love you** | Flip cards |
| 8 | **Love letter** | A sealed envelope that opens |
| 9 | **Open when…** | Letters for different moods |
| 10 | **Couple games** | A quiz and a memory match |
| 11 | **Love coupons** | Scratch to reveal |
| 12 | **Bucket list** | Plans to tick off together |
| 13 | **Final surprise** | One last question |

## 🎨 Design

- **Palette:** blush pink, cream, rose, soft lavender and a touch of gold
- **Type:** elegant serif headings with handwritten notes
- **Motion:** floating petals, scroll animations, a heart cursor on desktop and tap hearts on phones
- **Comfort:** respects reduced-motion settings

## 🚀 Quick start

You need a recent LTS version of [Node.js](https://nodejs.org).

```bash
npm install
npm run dev       # local development
npm run build     # production build into dist/
npm run preview   # check the production build
```

## 🛠 Make it yours

### 1. Edit `src/config.ts`

All names, dates, captions, letters and quiz questions live here.

| Field | Meaning | Format |
|---|---|---|
| `herName` | Her name | Text |
| `nickname` | What you call her | Text |
| `yourName` | Your name | Text |
| `birthdayDate` | Her birthday | `YYYY-MM-DD` |
| `anniversaryDate` | When your story began | `YYYY-MM-DD` |

### 2. Add your photos and song

```text
public/
├── photos/
│   ├── photo1.jpg
│   ├── …
│   └── photo6.jpg
└── music/
    └── song.mp3      # optional
```

> [!TIP]
> File names are case-sensitive on Vercel, so `Photo1.JPG` will not match `photo1.jpg`. Compress large photos so the site loads quickly on mobile.

## ▲ Deploy on Vercel

1. Push the project to a **private** GitHub repository.
2. In Vercel, choose **Add New → Project** and import it.
3. Confirm the settings below, then click **Deploy**.

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |

## ✅ Before you send the link

- [ ] Every placeholder is replaced
- [ ] All photos load, and the music plays after opening the gift
- [ ] The countdown shows the right date
- [ ] Tested on a real phone
- [ ] All 13 sections work

## 🔒 Privacy

A private repository protects the source code, **not the deployed site**. Anyone with the live link can view its photos and letters, so share it carefully and leave out anything too personal.

---

<div align="center">

**Made with ❤️, for one very special person.**

</div>
