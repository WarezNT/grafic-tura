# Teme UI — Grafic de Tură

Interfața web are un selector **Temă** în antetul fiecărei pagini (Exploatare,
Dispecer, DEDL, Manual și Sărbători). Oferă 12 variante în 6 colecții, fiecare
cu variantă luminoasă și întunecată, plus opțiunea **Automat**:

| Colecție | Luminos | Întunecat |
|---|---|---|
| Clasic | Clasic Luminos | Clasic Întunecat |
| Nord | Nord Luminos | Nord Întunecat |
| Catppuccin | Catppuccin Latte | Catppuccin Mocha |
| Gruvbox | Gruvbox Luminos | Gruvbox Întunecat |
| Solarized | Solarized Luminos | Solarized Întunecat |
| UniFi | UniFi Luminos | UniFi Întunecat |

„Automat (Colecție)” urmărește setarea sistemului (`prefers-color-scheme`) și
se schimbă live când aceasta se schimbă. O temă fixă rămâne fixă.

## Comportament

- Tema aleasă se salvează în `localStorage`, sub cheia `graficTura_theme`, și se
  aplică tuturor paginilor. Nu face parte din datele aplicației, din backup sau
  din exportul JSON.
- **Implicit:** Clasic Luminos. Modul Automat rămâne opțional.
- La print/PDF se folosește întotdeauna tema deschisă (`classic-light`);
  după print pagina revine la tema aleasă.
- Exportul Excel are paleta lui fixă și nu depinde de tema interfeței.
- Dacă `localStorage` nu este disponibil (de ex. anumite contexte `file://`),
  tema se aplică doar pentru sesiunea curentă, fără erori.

## Cum se adaugă o temă

1. Adaugă ID-ul și perechea luminos/întunecat în registrul din
   `src/core/ui/theme.js`.
2. Adaugă blocul `[data-theme="<id>"]` în `css/themes.css`, cu toți tokenii
   folosiți de interfață (lista completă se poate verifica cu
   `tools/harness/verify-theme.mjs`).
3. Verdează suita de teme.

Contractul tehnic complet (ID-uri, schema de stocare, boot inline, API și
criterii de acceptare) este în [`THEME_CONTRACT.md`](./THEME_CONTRACT.md).

## Credite palete

Lista de colecții și ideea de perechi luminoase/întunecate cu opțiune
„Automat” sunt inspirate de
[ProxMorph](https://github.com/IT-BAER/proxmorph) (IT-BAER; MIT declarat în
README-ul lor, fără fișier de licență în arbore). Nu s-a copiat CSS-ul sau
selectorii lor.

- [Catppuccin](https://github.com/catppuccin/catppuccin) — MIT
- [Nord](https://www.nordtheme.com) — MIT, Arctic Ice Studio
- [Gruvbox](https://github.com/morhetz/gruvbox) — MIT
- [Solarized](https://ethanschoonover.com/solarized) — MIT, Ethan Schoonover
- UniFi — doar inspirație din limbajul vizual (albastru și gri neutre);
  „UniFi” este marcă a Ubiquiti Inc. Nu se folosesc logo-uri sau assets.
- Clasic — paleta istorică a aplicației, păstrată pentru continuitate.
