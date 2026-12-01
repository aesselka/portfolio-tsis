# AGENTS.md — instructions for AI coding assistants

## Scope
Static personal website of Assel Bazhikey (KBTU, Information Systems) for TSIS #01.
Only edit files in this repository. Do not add frameworks, build tools, trackers or backend code.

## Files
- `index.html` — markup only. Every visible text element must have `data-i18n="section.key"`; attributes use `data-i18n-attr="alt:key"`.
- `i18n.js` — all texts. Every key must exist in `en`, `ru` and `kk`.
- `main.js` — effects, language switching, form validation. No external libraries.
- `style.css` — all styles; keep the existing colour variables and fonts.

## Commands
```bash
python3 -m http.server 8000            # local preview
node --check main.js && node --check i18n.js
```

## Conventions
- Semantic HTML (header / nav / main / section / footer), one `h1`.
- Every image has a translated `alt`. Buttons and inputs have labels.
- Respect `prefers-reduced-motion`. Layout must work from 360 px wide.
- Wrap `localStorage` access in try/catch.

## Content rules
- Only truthful information provided by Assel. Never invent achievements, numbers or links.
- Never publish phone number, home address, grades, documents or other people's photos.
- No placeholder text (lorem ipsum, TODO) in the release.

## Acceptance criteria
- Language switcher (KK / RU / EN) is visible on every screen; switching changes all text, `<html lang>`, title and meta description.
- No missing translation keys (each key present in all three languages).
- Contact form shows translated validation errors and does not send data to any server.
- No horizontal scrolling at 360 px; no console errors on the deployed HTTPS site.
