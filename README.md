# Grafic de Tură

Aplicație web **statică** (fără server, fără instalare) pentru graficele de ture:
**Exploatare** (electricieni, Urban/Rural, T1/T2/T1A/T2A/8h/INST) și **Dispecer**
(Dispecer clasic + DEDL).

Pagini:
- `index.html` — Exploatare
- `dispecer.html` — Dispecer
- `dedl.html` — Dispecer DEDL
- `sarbatori.html` — setări comune de sărbători legale
- `manual.html` — manualul în pagină separată (toate modulele)

Datele se salvează local în browser (localStorage + IndexedDB; IndexedDB e doar copie de
siguranță, sursa principală e localStorage). Exportul Excel cere internet (ExcelJS se încarcă
din CDN); restul funcțiilor merg offline.

## Utilizare

Deschide `index.html` în Chrome sau Edge (sau servește folderul local, de ex.
`python -m http.server`). Selectorul „Modul” din antet duce la celelalte aplicații.

**Demo:** https://wareznt.github.io/grafic-tura/

## Teme

Interfața are un selector **Temă** în antet, disponibil pe toate cele 5 pagini:
12 variante în 6 colecții (Clasic, Nord, Catppuccin, Gruvbox, Solarized, UniFi),
cu variante luminoase/întunecate și opțiunea **Automat** (urmează setarea
sistemului). Alegerea se salvează în browser și se aplică tuturor paginilor;
printul rămâne mereu pe tema deschisă, iar Excelul este independent de temă.
Detalii și credite: [`docs/THEMES.md`](docs/THEMES.md).

## Dezvoltare

Sursele sunt în `src/`, ca module ES: `src/core/{domain,state,platform,ui}` + `src/core/app-core.js`,
`src/modes/`, `src/manuals/`, `src/pages/` și `src/entries/`. Fișierele legacy `js/` și `modes/`
au fost migrate; nu mai există surse runtime în afara `src/`. Build-ul folosește Node + esbuild
**doar pe partea de dezvoltare** și produce bundle-uri
clasice (IIFE) în `dist/`, comise în repo — site-ul publicat rămâne complet static, iar
paginile funcționează și deschise direct din `file://` (de aceea nu se folosesc
`<script type="module">`). Detaliile migrării sunt în
[`docs/REFACTOR_PLAN.md`](docs/REFACTOR_PLAN.md) și
[`docs/LEGACY_GLOBAL_SURFACE.md`](docs/LEGACY_GLOBAL_SURFACE.md).

```powershell
npm install          # doar o dată; instalează esbuild
npm run build        # src/entries/*.js -> dist/*.js
npm run test:unit    # teste unitare Node (tests/unit/)
npm run test:harness # suita jsdom din ../tools/harness
npm run verify       # build + unit + harness
```

## Testare

Harness-ul headless (jsdom) stă în afara repo-ului, în `..\tools\harness` — vezi
[`tools/harness/README.md`](../tools/harness/README.md). Nu are nevoie de Chrome; rulează
motorul real de generare și compară rezultatele cu baseline-urile din `tests/`.

## Licență

MIT
