# Assel Bazhikey — personal website (TSIS #01, Software Engineering)

A three-language (Kazakh / Russian / English) personal website built for KBTU
Software Engineering, Teacher-Supervised Individual Study #01.
It started as a copy of my portfolio site and was extended with a language
switcher, education, completed subjects, life beyond code, future plans,
a contact form and a privacy statement.

## Tech
- Plain HTML5, CSS and vanilla JavaScript — no build step, no dependencies.
- Fonts: Google Fonts (Inter Tight, Instrument Serif, SIL Open Font License).
- Hosting: InfinityFree (free subdomain, HTTPS).

## Structure
```
index.html      page markup; every translatable element has data-i18n="key"
i18n.js         all texts in three languages (window.I18N.en / ru / kk)
main.js         scroll/cursor effects, language switching, contact-form validation
style.css       all styles (mobile-first breakpoints at 520 / 720 / 900 px)
assets/         assel.jpg (own photo, cropped), kiim.webp (own project screenshot)
docs/           sitemap and UML diagrams (Mermaid source)
```

## How languages work
1. Language is chosen from `?lang=kk|ru|en`, then from `localStorage`, then from the browser language, otherwise English.
2. `applyLang()` replaces the content of every `[data-i18n]` element and attributes listed in `[data-i18n-attr]` (e.g. `alt`, `aria-label`, meta description), sets `<html lang>` and the page title.
3. The choice is saved in `localStorage` and in the URL, so a shared link opens in the same language.

## Run locally
```bash
python3 -m http.server 8000   # then open http://localhost:8000/?lang=kk
```

## Deploy to InfinityFree
1. Create a hosting account and a free subdomain (e.g. `24b031710.freedev.app`).
2. Open **File Manager → htdocs**, delete the default `index2.html`, upload `index.html`, `i18n.js`, `main.js`, `style.css` and the `assets/` folder.
3. Enable the free SSL certificate and open the `https://` address.
4. Check all three languages, every link, the form and the mobile layout on the live URL.

## Privacy
No accounts, cookies, analytics or database. The contact form only opens the visitor's own email app.
No home address, phone number, grades or documents are published.

## License
Code: MIT © 2026 Assel Bazhikey. Photos and texts: © Assel Bazhikey, all rights reserved.
# portfolio-tsis
