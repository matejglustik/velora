# VELORA – Mountain Hotel & Spa / GLSTK Studio

Fiktívny ukážkový hotelový web. Decap CMS + GitHub + Netlify. Bez npm inštalácie.

## 1. GitHub
Rozbaľ ZIP. Vytvor nové repository napr. `velora` s vetvou `main` a nahraj **obsah** rozbaleného priečinka, nie ZIP. `index.html`, `netlify.toml`, `admin`, `assets`, `content` a `scripts` musia byť v koreňovom priečinku repozitára. Ak používaš inú vetvu, nastav `branch` v `admin/config.yml` alebo environment variable `VELORA_CMS_BRANCH` na Netlify.

## 2. Netlify
Vyber Add new project → Import an existing project → GitHub → velora. Nastavenia:
- Base directory: prázdne
- Build command: `node scripts/configure-cms.cjs`
- Publish directory: `.`
- Production branch: `main`
Súbor `netlify.toml` nastaví build automaticky. Skript odvodí GitHub owner/repo z `REPOSITORY_URL` (alebo git remote origin). Ak sa to nepodarí, v `admin/config.yml` zmeň `YOUR-GITHUB/velora` na skutočný názov `owner/repo`. Deploy musí byť z GitHub, nie iba ručný upload cez Drop.

## 3. Prihlásenie do CMS
Decap CMS používa GitHub backend s Netlify OAuth. V GitHub Settings → Developer settings → OAuth Apps → New OAuth App nastav Homepage URL na adresu nového webu a Authorization callback URL na `https://api.netlify.com/auth/done`. V Netlify Project configuration → Access & security → OAuth → Authentication providers nainštaluj GitHub providera s Client ID a Client Secret. Ak už máš OAuth aplikáciu pre ARKON, môžeš použiť jej údaje, ak nastavenia a prístup vyhovujú, alebo vytvor samostatnú aplikáciu. Secret nevkladaj do GitHub repozitára ani do verejného HTML.

Otvoriť `https://TVOJ-WEB.netlify.app/admin/` → Login with GitHub. Prihlásený účet musí mať právo zapisovať do repozitára. Po Publish sa zmena uloží do GitHub a Netlify vytvorí nový deploy. Skutočné prihlásenie je možné overiť až po pripojení účtov.

Dokumentácia: https://decapcms.org/docs/github-backend/ a https://decapcms.org/docs/docusaurus/

## Obsah
V administrácii môžeš meniť úvod, značku, fotografie hotela, názvy a ceny troch izieb, kapacitu, wellness, reštauráciu a štyri jedlá, ročné obdobia, deväť záberov galérie, osem turistických atrakcií (vrátane zdrojov a licencií) a záverečnú sekciu. Počet existujúcich kariet je pevný, nie je možné pridávať ďalšie bez zmeny šablóny. Pri zmene kapacity aktualizuj aj slovný popis izby. Pri výmene fotografie atrakcie uprav aj jej zdroj, záložnú URL, autora a licenciu. Fotky hotela sú ilustračné a uložené lokálne, fotografie atrakcií sa načítavajú z externých Wikimedia Commons URL; ich dostupnosť nie je garantovaná. Môžeš ich nahradiť vlastnými lokálnymi fotografiami cez CMS.

Rezervácia je demo, neodosiela objednávku ani platbu. Ovládanie témy, menu, galérie, sezónnych filtrov a rezervácií je JavaScriptové; testuj cez skutočnú HTTPS adresu, nie statický náhľad ChatGPT alebo lokálne Súbory iPhone.

## Lokálne testovanie
Spusti `node scripts/configure-cms.cjs` a napr. `python -m http.server 8000` v koreňovom priečinku. Otvor `http://localhost:8000/`. Admin prihlásenie vyžaduje nastavenú OAuth integráciu.
