# As I've Written

As I've Written is the interactive portfolio of Dionisius Geovanni Caesario, styled after the "As I've Written" interface in Honkai: Star Rail and the lore of Amphoreus. Visitors can read it as a book or open it as the author's desktop.

> **Status:** live at [dionisius.seleniasync.com](https://dionisius.seleniasync.com), version 2.2.1. The first version is kept at the tag `v1.0.0` and the branch `v1`. What was built in each stage is in [docs/ROADMAP.md](docs/ROADMAP.md) (in Indonesian).
>
> **Using an AI agent?** This project includes an [AGENTS.md](AGENTS.md). Many agents read it by themselves. If yours does not, ask it: "Read AGENTS.md, then help me with this project."

## Technical Specifications

* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Framework:** [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/)
* **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) and CSS Modules
* **Animation:** [Framer Motion](https://motion.dev/)
* **Icons:** [Lucide](https://lucide.dev/)
* **Deployment:** Vercel
* **CI:** GitHub Actions copies the shared project list every three hours

## Features

1. **Two ways to read:** a 3D book cover opens the book, or the author's desk with its apps. Both show the same content.
2. **Book mode:** Dedication, Prologue, Chapters, Epilogue and Afterword, with turning pages.
3. **Desktop interface:** a monitor frame with a running clock, app icons, windows and a holographic glitch overlay.
4. **Dionisius.exe (About Me):** introduction and tech stack.
5. **Chronicles.exe (Experience):** the career as numbered chapters, each with its own illustration.
6. **Projects.wav (Projects):** a timeline of projects, with a folder tree and a detail panel.
7. **Constellation.exe (Skills):** a star map of skills with zoom and drag. It is built from the projects, and each star shows the projects that use it.
8. **CV-Resume.exe (Resume):** the assistant Mem tells the story line by line, with a recap and a CV download in English and Indonesian.
9. **Transmission.exe (Contact):** contact and social links.
10. **Phonograph.exe (Music):** a music player with video backgrounds.
11. **Display.exe (Wallpaper):** switches the wallpaper of the desk.
12. **Opening sequence:** a loading montage in 17 languages, shown once per visit.
13. **A link for every page:** each app, chapter group and project has its own URL, and the Back button works everywhere.
14. **Readable without JavaScript:** the server also sends the text of every page, for search engines.
15. **Reduced motion:** heavy animation is lighter on phones and stops under `prefers-reduced-motion`.

## Project Structure

```text
as-i-have-written/
├── .github/workflows/   # Sync projects
├── app/
│   ├── (site)/          # Every page of the site, chosen by its URL
│   └── og/              # Preview image for shared links
├── components/          # The shell, the book, the desk and one file per app
├── context/             # Wallpaper and video state
├── data/                # All content: profile, experience, projects, songs, ...
├── docs/                # Roadmap, decisions and design reference (in Indonesian)
├── lib/                 # URLs, navigation, SEO
├── public/              # Music, video, wallpapers, certificates, CV
├── scripts/             # Project sync
├── AGENTS.md            # Guide for AI agents
└── CLAUDE.md            # Project conventions (in Indonesian)
```

## Getting Started

**Prerequisites:** Node.js 20.9 or newer.

```bash
git clone https://github.com/HanashiroYuriku/as-i-have-written.git
cd as-i-have-written
npm install
npm run dev
```

The site runs at `http://localhost:3000`. No environment variables are needed.

## Changing the Content

All content is in `data/`. Components only show what they are given.

| What | Where |
| --- | --- |
| Introduction and tech stack | `data/profile.ts` |
| Career chapters | `data/experiences.ts` |
| Resume dialogue | `data/resume.ts` |
| Academic, internship and training projects | `data/projects.ts` |
| Personal projects | `projects.json` in the [GitHub profile repository](https://github.com/HanashiroYuriku/HanashiroYuriku) |
| Contacts | `data/contacts.tsx` |
| Songs and wallpapers | `data/song.ts`, `data/wallpaper.ts` |
| Dedication, afterword and colophon | `data/book.ts`, `data/colophon.ts` |
| CV files | `public/cv/` |

Do not edit `data/projects.json` here. The "Sync projects" workflow replaces it with the list from the profile repository every three hours. To update it now, run that workflow from the Actions tab, or run `node scripts/sync-projects.mjs`.

## Development

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | ESLint |
| `node scripts/sync-projects.mjs` | Copy the shared project list now |

### Pre-Push Checklist

Before committing and pushing, run the verification suite locally:

```bash
# 1. Check the code
npm run lint

# 2. Make sure the production build works
npm run build
```

## Known Limitations

* There are no automated tests, and `npm run lint` still reports two problems in `components/HomeShell.tsx`.
* Music and video files are large, so the first song can take a moment on a slow connection.
* The book and the desk are in English only; only the CV is also in Indonesian.

## License

© Hanashiro Yuriku | Dionisius Geovanni Caesario. All rights reserved. The code is public to read, but the code, design and texts may not be reused without permission.

Game names, characters, music and wallpapers belong to HoYoverse and their original creators. The fonts in `assets/fonts/` keep their own license, the SIL Open Font License.

## Credits & Acknowledgements

* **Hanashiro Yuriku | Dionisius Geovanni Caesario**
* Developer: **Hanashiro Yuriku**
* AI Co-Pilot & Coding Companion: Google Gemini
* **Claude Code** - *AI Pair Programmer*
  Assisted in building version 2 stage by stage, and brought this README into the shared format.
* **Yuriku & Agents** - *Personal AI team, powered by Claude*
  Tokiha (Application Maintainer): checks this README against the shared format, and its entry in the shared project list.
* Theme Inspiration: Amphoreus.

**Disclaimer:** *This is a fan-made tribute and not an official site. It is not affiliated with, endorsed, or sponsored by HoYoverse/Cognosphere.*

"And with this, As I've Written officially comes to an end... See you later."
