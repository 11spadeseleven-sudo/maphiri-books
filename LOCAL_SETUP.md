# Maphiri's Books — Local setup

## Requirements

- Node.js 20 or newer
- npm

## Run the website

1. Extract the ZIP file.
2. Open Terminal in the extracted `maphiris-books` folder.
3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the local development server:

   ```bash
   npm run dev
   ```

5. Open the local address shown in Terminal, normally:

   ```text
   http://localhost:3000
   ```

Stop the server with `Ctrl + C`.

## Main homepage files

- `app/page.tsx` — homepage React structure and content
- `app/globals.css` — complete visual styling and responsive layout
- `app/layout.tsx` — page metadata and global shell
- `public/assets/` — Maphiri artwork and book covers

## Production check

```bash
npm run build
```
