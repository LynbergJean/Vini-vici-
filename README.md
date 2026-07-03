# 🐱 Cat Explorer — Veni Vici

Discover random cat breeds from around the world. Click attributes to ban them from future results and build your own discovery filter!

## Demo

> _Add a GIF walkthrough here before submission_

## Features Implemented

- [x] **Discover button** — fetches a random cat breed photo via The Cat API on every click
- [x] **Three consistent attributes** displayed per result — Breed name, Origin, and Life Span
- [x] **One photo at a time** with at least one image per API call
- [x] **Clickable attributes** — clicking any attribute chip adds it to the ban list
- [x] **Ban list** — banned attributes are shown in the left sidebar; clicking a ban removes it
- [x] **Ban list filtering** — future results skip any breed that matches a banned attribute
- [x] **History** — previously viewed breeds appear in the right sidebar (most recent first)
- [x] **Random results** — a random breed is picked from 65+ available breeds on every request

## How to Run

```bash
npm install
npm run dev
```

Then open   ➜  Local:   http://localhost:5174/ in your browser.

## API

Uses [The Cat API](https://thecatapi.com/) — free, no API key required for read-only requests.

- `GET /breeds` — fetches all 67 breeds on startup
- `GET /images/{id}` — fetches the photo for the randomly chosen breed

## Tech Stack

- React 19
- Vite 6
- The Cat API (free, no key required)
- Plain CSS (no external UI library)

## Project Structure

```
src/
├── App.jsx              # Root component — state, API logic, layout
├── App.css              # Layout and global component styles
├── index.css            # CSS reset + body styles
└── components/
    ├── CurrentCard.jsx  # Displays current cat photo + attribute chips
    ├── CurrentCard.css
    ├── BanList.jsx      # Left sidebar — banned attributes
    ├── BanList.css
    ├── History.jsx      # Right sidebar — previously seen cats
    └── History.css
```
