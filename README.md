# Keferastrology.com

- Zdroj prezentace sestavené na https://keferastrology.com/
- V současné chvíli se celé prezentace vystavuje přes webovou služku webonode.cz
- Aktuální adresa: https://keferastrology-com.webnode.cz/


--- 

Náhled této prezentace je k dispozici na adrese https://kefer-astrology.github.io/web-presentation




## Vývoj

- založeno na [SvelteKit](https://svelte.dev/docs/kit/introduction) kompilováno pomocí [Vite](https://vite.dev/guide/), vše se generuje jako statické HTML.
- náhled při vývoji: `npm run dev`

### Sestavení

- `npm run build:wedos` – web pro WEDOS do složky `build/` (kořen domény, včetně `.htaccess`). Obsah složky `build/` se celý nahraje přes FTP do kořene webu (smazat staré soubory, ať se nehromadí staré skripty).
- `npm run build` – náhled pro GitHub Pages do složky `docs/` (adresa `/keferastrology.com`).
- lokální kontrola výsledku: `cd build && python3 -m http.server` a otevřít http://localhost:8000

### Struktura

- jazyk je součástí adresy: `/cs/...`, `/en/...` (stránky v [`./src/routes/[lang=lang]/`](./src/routes/[lang=lang]/))
- obsah v Markdownu – každá položka je složka, v ní jeden soubor na jazyk (`cs.md`, volitelně `en.md`; chybí-li překlad, zobrazí se česká verze s upozorněním):
    - novinky [`./src/content/news/`](./src/content/news/) – hlavička `title`, `date`, `perex`, `image`
    - události [`./src/content/events/`](./src/content/events/) – navíc `time`, `place`, `address`, `link`; dělí se automaticky na nadcházející a proběhlé
- texty rozhraní (menu, tlačítka, krátké texty stránek) jsou v [`./src/lib/translations/`](./src/lib/translations/) (kontrola: `npm run translations:check`)
- konfigurace Apache pro WEDOS [`./static/.htaccess`](./static/.htaccess)
- základní barevná paleta [`./src/app.css`](./src/app.css)


## To-Do

- CSS
    - trošku nějaký trasnition
- přepínač na překlady
- Donation
    - Paypal (nějaký jiný) acocunt vytvořit
    - [Free Donate Button - Donorbox Nonprofit Fundraising Software](https://donorbox.org/)
- Aktuality