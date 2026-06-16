# Data Art Board

An interactive sticky notes application built as a Single Page Application. Users can create, move, resize, edit, and delete colorful stickers on a virtual board. All data persists in the browser's localStorage.

## Features

- **Create** — right-click anywhere on the board to add a new sticker at that position
- **Edit** — click on a sticker and type directly in the textarea
- **Move** — drag stickers anywhere on the board
- **Resize** — use the resize handle in the corner of each sticker
- **Delete** — drag a sticker into the trash zone at the bottom of the board
- **Persist** — stickers are automatically saved to localStorage and restored on reload

## Tech Stack

| Tool | Version |
|---|---|
| React | 19.2 |
| TypeScript | 6.0 |
| Vite | 8.0 |
| React Router | 7.17 |

## Getting Started

```bash
npm install
npm run dev
```

Other available scripts:

```bash
npm run build    # type-check + production build
npm run preview  # serve the production build locally
npm run lint     # run ESLint
```

## Project Structure

The project follows the **Feature-Sliced Design (FSD)** architecture:

```
src/
├── app/              # Router setup and root layout
├── pages/            # Route-level page components
│   ├── Home.tsx      # Board page
│   └── About.tsx     # About page
├── widgets/
│   └── StickerBoard/ # Main feature: board, drag/resize logic, trash zone
├── entities/
│   └── sticker/      # StickerEntity type + localStorage persistence
└── shared/           # Reusable UI (Sticker, Header, ContextMenu) and utils
```

### Key modules

- `widgets/StickerBoard/hooks/useStickers.ts` — all sticker state and CRUD operations
- `widgets/StickerBoard/StickerBoard.tsx` — pointer event handling, trash zone collision
- `entities/sticker/stickerStorage.ts` — save/load stickers from localStorage
- `shared/utils/utils.ts` — `isIntersection()` for intersection detection
