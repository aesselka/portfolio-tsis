# Design diagrams (Mermaid source)

## Sitemap
```mermaid
flowchart LR
  H["index.html ?lang=kk, ru, en"] --> A[01 About + photo]
  H --> W[02 Selected work]
  H --> X[03 Experience]
  H --> E[04 Education + completed subjects]
  H --> T[05 Toolkit]
  H --> L["06 Beyond code: hobbies, extracurricular, achievements"]
  H --> P[07 Future plans]
  H --> C[08 Contact form + links + privacy statement]
```

## Use-case diagram
```mermaid
flowchart LR
  V((Visitor))
  V --> U1[Read profile sections]
  V --> U2[Switch language KK/RU/EN]
  V --> U3[Open project links]
  V --> U4[Send a message via contact form]
  U4 --> U5[Validate input]
  U4 --> U6[Open own email app]
```

## Sequence: switching language
```mermaid
sequenceDiagram
  actor Visitor
  participant Btn as Language button
  participant JS as main.js applyLang()
  participant Dict as i18n.js (window.I18N)
  participant LS as localStorage
  Visitor->>Btn: click "RU"
  Btn->>JS: applyLang("ru")
  JS->>Dict: look up every data-i18n key
  Dict-->>JS: Russian strings (fallback to English)
  JS->>JS: update text, alt, aria-label, title, html lang
  JS->>LS: save "ru" (try/catch)
  JS->>JS: history.replaceState(?lang=ru)
```

## Component diagram
```mermaid
flowchart LR
  subgraph Browser
    HTML[index.html markup with data-i18n keys]
    CSS[style.css]
    I18N[i18n.js translations]
    MAIN[main.js effects, i18n, form]
  end
  HTML --> CSS
  HTML --> I18N
  HTML --> MAIN
  MAIN --> I18N
  MAIN --> LS[(localStorage: lang)]
  MAIN --> MAIL[mailto: visitor's email app]
  HTML --> GF[Google Fonts]
  Host[InfinityFree htdocs over HTTPS] --> HTML
```
