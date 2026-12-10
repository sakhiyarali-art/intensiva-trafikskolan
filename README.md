# Intensiva Trafikskolan – hemsida (Next.js)

Byggd med Next.js (React) och GSAP (Split Text, ScrollTrigger).

## Kom igång i VS Code

1. Installera Node.js (LTS) från https://nodejs.org om du inte redan har det.
2. Öppna den här mappen i VS Code.
3. Öppna terminalen (Ctrl + Ö eller Terminal > New Terminal) och kör:

   npm install
   npm run dev

4. Öppna http://localhost:3000 i webbläsaren.

## Var ändrar jag saker?

- `data/content.js` – priser, körpaket, länkar till e-handeln, kontaktuppgifter, öppettider och omdömen.
- `app/globals.css` – all stil. Färger och mått ligger högst upp under `:root`.
- `app/<sida>/page.jsx` – innehållet på varje sida.
- `components/Block.jsx` – återanvända delar (sidhuvud, körpaket, prislistor, steg, CTA).
- `components/anim.jsx` – animationerna (Split Text, scroll, nedräkning, bilarna).
- `public/` – logotyper och STR-loggan.

Alla köpknappar går till rätt produkt i https://elev.intensivatrafikskolan.se/shop
