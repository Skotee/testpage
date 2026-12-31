# UTW Siewierz – prototyp nowej strony

Astro (statyczna strona) + Pagefind (wyszukiwarka). Treści wpisów w Markdown w `src/content/`.

## Uruchomienie
    npm install
    npm run dev       # podgląd na http://localhost:4321
    npm run build     # buduje dist/ i indeks wyszukiwarki

## Struktura
- `src/content/aktualnosci/`, `src/content/archiwum/` – wpisy (frontmatter: title, rok, nr, temat, zdjecia, staryAdres)
- `src/data/site.ts` – menu, komunikat na górze strony, wydarzenia, harmonogram
- `src/components/Kartka.astro` – blok daty (kartka z kalendarza)
- `scripts/make-content.mjs` – generuje przykładowe wpisy (do zastąpienia skryptem migracji)

## Stan prototypu
Treści, daty, godziny i zdjęcia są przykładowe. Do zrobienia w pełnej wersji: migracja archiwum,
zdjęcia i galeria z powiększeniem, logo, podstrony O nas / Erasmus+ / Dokumenty / RODO / Deklaracja,
.htaccess z przekierowaniami, wdrożenie przez GitHub Actions na Hostido.
