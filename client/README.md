# Book Creator

Book Creator is a React application for building digital book pages with text,
image, video, audio, live-data, and 3D-object widgets. Books can be saved by
the editor and opened in the reader.

## Architecture

- **Client:** React 19 with Vite. `App.jsx` provides the editor, reader, and
  home routes.
- **Editor:** Page and widget state stays in `Editor.jsx`. `Canvas`, `Sidebar`,
  and widget components divide drag-and-drop editing responsibilities.
- **Reader:** Saved books are loaded from the API and rendered page by page.
- **Server:** Express exposes `GET /api/books` and `POST /api/books`.
  Mongoose stores validated book documents in MongoDB.
- **Drag and drop:** React DnD keeps widget placement and movement separate
  from the page state logic.

## Setup

Requirements: Node.js, npm, and MongoDB running locally.

Install dependencies:

```bash
cd server
npm install

cd ../client
npm install
```

Start the API in one terminal:

```bash
cd server
node server.js
```

Start the client in another terminal:

```bash
cd client
npm run dev
```

The client uses `http://localhost:3000` for the API. The Vite development URL
is normally `http://localhost:5173`.

## Useful Commands

Run from `client`:

```bash
npm run lint
npm run build
npm run preview
```

## Packages

**Client:** React, React DOM, React Router, React DnD, the HTML5 DnD backend,
Axios, Tailwind CSS, and the Tailwind Vite plugin. Vite and ESLint are used for
development and validation.

**Server:** Express, Mongoose, CORS, Express Validator, and dotenv. Nodemon is
available as a development dependency.
