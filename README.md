# Vhelan Technologies Website (React + Vite)

## Run it on your computer
1. Install Node.js 18 or newer: https://nodejs.org
2. Open this folder in a terminal (or VS Code) and run:
   ```
   npm install
   npm run dev
   ```
3. Open http://localhost:5173 in your browser.

## Change your details (phone, email, address, social links)
Open `src/data.js`. Everything at the top under `COMPANY` controls:
- WhatsApp number (format: `91XXXXXXXXXX`, no `+` or spaces)
- Phone shown on the site, email, address
- LinkedIn / Instagram / YouTube / X links

All text for services, process, industries, portfolio and so on is in the same file.

## Add your banners later (hero slider)
1. Put your banner images in `public/banners/` (for example `slide1.webp`).
2. In `src/data.js`, find the slide in `SLIDES` and set
   `banner: 'banners/slide1.webp'`.
3. The banner fills the navy panel on the right side of the hero (on mobile it shows
   below the text). The headline and buttons stay as live text on the left, which is
   better for Google and sharper on phones. Recommended banner size: 1200 x 1000 px.

## Portfolio (Our work)
- Project text (name, summary, highlights) is in `PROJECTS` in `src/data.js`.
- Screens and captions are in `src/shots.js`; image files are in `public/work/`.
- To add a screen: put a full-size `.webp` and a `-t.webp` thumbnail in `public/work/<project>/`
  and add a line to `src/shots.js`. To hide a screen, delete its entry.

## Replace images
All illustrations are in `public/img/`. Replace a file with the same name to swap it.
Portfolio: put your real project screenshots in `public/img/` and update `PORTFOLIO` in `src/data.js`.

## Publish on GitHub Pages (automatic)
This project includes `.github/workflows/deploy.yml`. Every push to the `main` branch builds
the site and publishes it.
1. Push this folder to https://github.com/vhelantechnologies/web (branch `main`).
2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to finish (about 1 to 2 minutes).
4. Your site will be live at **https://vhelantechnologies.github.io/web/**
5. Custom domain (optional): Settings → Pages → Custom domain.

## Publish online (other free options)
```
npm run build
```
Upload the `dist` folder to **Netlify** (drag and drop at app.netlify.com/drop),
or push the project to GitHub and import it on **Vercel**. Then connect your domain.

## Project structure
```
public/img/          illustrations, logo, icons
src/data.js          ALL content and contact details
src/components/      Navbar, HeroSlider, Sections, Footer, OfferPopup
src/index.css        colours, fonts and all styles (colours at the top)
```

## Included features
- Hero slider with 4 slides, labelled tabs and progress bars (swipe on mobile, pauses on hover)
- Interactive services explorer (tabs on desktop, accordion on mobile)
- Our-model flow diagram and comparison table (turns into cards on phones)
- Process timeline, launch-offer ticket, case study, industries, FAQ, colleges, contact
- Launch-offer popup after 5 seconds (hidden for 7 days once closed)
- Contact form that opens WhatsApp with the visitor's details filled in
- Tested at 360, 390, 768, 1024, 1366 and 1920 px widths
