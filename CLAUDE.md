# PeakSpin website: upute za Claude Code

Javna stranica aplikacije PeakSpin (Next.js 16, statični export): opis igara, politika privatnosti, uslovi korištenja, brisanje naloga. Jezici bs i en.
Komunikacija je na bosanskom.

Jedan od četiri odvojena repozitorija (`app`, `backend`, `dashboard`, `website`). Website ne koristi zajedničke pakete.

## Komande
```bash
pnpm install
pnpm dev        # http://localhost:3200
pnpm build      # statični sajt u out/ (bilo koji hosting: Netlify, Vercel, Cloudflare Pages, nginx)
pnpm typecheck
pnpm lint
```

## Struktura
- `src/app/[lang]/...`: root layout je u `[lang]` (`<html lang>`), `generateStaticParams` = bs, en; `dynamicParams = false`.
- Stranice: `/bs/`, `/bs/privacy/`, `/bs/terms/`, `/bs/delete-account/` (i `/en/...`). `src/app/(root)` (svoj root layout) šalje `/` na jezik browsera; u buildu je to `out/index.html`.
- Imena igara su Solitaire (stranica `/peaks/`) i Pickup (stranica `/spin-yamb/`) od 2026-12-12 (PLAN A15.1); adrese ostaju. Prepreka ključa je "Ključ i lokot" (bez lanca).
- Stranice igara: `/bs/peaks/`, `/bs/mahjong/`, `/bs/freecell/`, `/bs/spider/`, `/bs/kockice/`, `/bs/spin-yamb/`, `/bs/blocks/`, `/bs/blockfit/` (i `/en/...`). Kocke (CSS) i sto koji se sam baca crta `src/components/dice.tsx`, lepeza na početnoj je `DiceFan`. FreeCell sto crta `src/components/freecell.tsx`. Na početnoj kartice igara imaju lepezu koja se sama igra (`src/components/autoplay.tsx`: PeaksFan, MahjongFan, FreeCellFan; poza kroz CSS varijable, hover je širi), a brojke broje od nule (`src/components/stat-card.tsx`), tekstovi u `src/lib/games.ts`. Mahjong pločice i sto (Toranj) crta `src/components/mahjong.tsx` (isti simboli kao u aplikaciji) (brojevi = default pravila igre).
- Stranica Peaksa ima dio "Prepreke i specijalne karte" (`obstacles` u `src/lib/games.ts`).
- Maskota Vrhko (en: Peaky) kao SVG (`src/components/mascot.tsx`, isti crtež kao `app/src/components/Mascot.tsx`; poze wave, talk, celebrate, sad; CSS `guide-blink`, `vrhko-wave`, `bob`): na početnoj je znak bez kvadrata ikonice (`src/components/brand-mark.tsx`, isti crtež kao `public/logo.svg`; stoji mirno, a luk se povremeno zavrti `mark-spin` i bočni vrhovi, puni trouglovi, se naizmjenično dižu `mark-left`/`mark-right`) a Vrhko ispod njega šeta odvojeno (`vrhko-stroll` = hod lijevo-desno, `vrhko-hop` = skokovi, njihanje i skok sa okretom, `vrhko-say` = oblačić `mascotHello` se sakrije dok šeta; sve na istom ritmu od 14 s) i ima sekciju "Upoznaj Vrhka" (`mascotTitle`, `mascotText`, `mascotPoses` u `dict.ts`). `html`/`body` imaju `overflow-x: clip`, pa ukrasi smiju viriti preko ruba bez horizontalnog skrola na telefonu.
- Lepeza kocki (`DiceFan`, klasa `fan-dice`) se okreće oko centra kocke, a ne oko tačke ispod kao karte.
- Svaka stranica igre ima sekciju "Kampanja i priča" (`src/components/campaign-section.tsx`, tekstovi i broj nivoa u `src/lib/campaigns.ts`): vodič nacrtan kao SVG (`src/components/guides.tsx`, isti likovi kao `GuideArt` u aplikaciji, oči trepću kroz CSS `guide-blink`), priča i poglavlja kao staza do pehara. Kad se kampanje promijene (`pnpm gen:campaign`, dashboard), ručno ažurirati brojeve i poglavlja u `campaigns.ts`.
- Kontakt: `/bs/contact/` (i `/en/`), forma `src/components/contact-form.tsx`, tekstovi `src/lib/contact.ts`. Šalje na backend `POST ${site.apiUrl}/contact` (`NEXT_PUBLIC_API_URL`, default `http://localhost:2568`); poruke se vide u dashboardu (Kontakt). Kad server nije dostupan, forma nudi email.
- Zaglavlje (logo, igre, kontakt, jezik) je u `src/app/[lang]/layout.tsx`; linkovi su `NavLink` (`src/components/nav-link.tsx`, klijent): otvorena stranica dobije pozadinu i crtu dole u boji linka (`aria-current`). Zaglavlje je sticky (ostaje gore pri skrolanju, poluprozirna pozadina sa `backdrop-blur`, `z-50`). Sticky radi jer `html`/`body` imaju `overflow-x: clip`, a ne `hidden`.
- Tekstovi: `src/lib/dict.ts` (početna), pravni tekst je u samim stranicama (bs i en).
- Animacije: samo CSS (`globals.css`: float, tilt-in, shimmer, deal, glow, lift/shine) + `RevealObserver` (`src/components/reveal.tsx`) doda `.in` sekcijama sa klasom `reveal` kad uđu u ekran. "Smanji pokrete" gasi animacije; bez JavaScripta `<noscript>` stil sve pokaže.
- Ukras u pozadini (`deco.tsx`, `FloatingDeco game=…`, 2026-12-15): na stranici igre lebdi ono iz te igre (karte; Spider samo pik; Mahjong pločice, Kockice kocke, Pickup simboli, Blokovi i Slagalica komadi iz `Cell` u `blocks.tsx` / `blockfit.tsx`), bez `game` (početna, kontakt) mješavina. Vanjski element se pri učitavanju polako nagne (`tilt-in`), unutrašnji lebdi (`float`). Nagib nije u `float` keyframeovima, jer bi karta tokom `animation-delay` stajala ravno pa skočila u nagnut položaj.
- Ilustracije bez slika: `MiniTable` (`src/components/cards.tsx`) crta sto TriPeaks/Golf/Piramida kao u igri, `Reels` (`src/components/reels.tsx`) su rolne koje se mogu probati (3 vrtnje, zadržavanje); simboli su SVG-ovi u `public/symbols` (iz `pnpm gen:symbols` u `../app`, ne uređivati ručno). Prave snimke ekrana iz aplikacije mogu se dodati kasnije.
- Države (PLAN A14, 2026-12-10): politika privatnosti ima "Država" (samo država iz IP adrese preko lokalne baze, link "IP Geolocation by DB-IP" kao uslov licence, IP se ne čuva; inače regija telefona) i zaradu po prikazu reklame; datum izmjene `site.updated` 2026-12-10.
- Reklame i kupovine (PLAN A9): politika privatnosti (AdMob, RevenueCat, Google Play / App Store, postavke privatnosti reklama) i uslovi ("Kupovine i reklame") su dopunjeni; `public/app-ads.txt` ima zakomentarisan red za AdMob, prije objave upisati pravi ID izdavača. Početna više ne kaže "0 reklama" (sada "159 nivoa u kampanjama").
- Brojanje posjeta (`src/components/visit.tsx`, `VisitBeacon` u layoutu): pri svakoj stranici `sendBeacon` (text/plain, bez CORS preflighta) na `${site.apiUrl}/web/hit` sa putem i refererom; bez kolačića, "Do Not Track" / "Global Privacy Control" isključuju. Opisano u politici privatnosti ("Statistika korištenja", "Web stranica"). Rezultati su na Pregledu u dashboardu.
- `src/lib/site.ts` (popunjeno 2026-12-15): domena `https://peakspin.spillthegames.com`, adresa backenda (`apiUrl`, u produkciji iz builda), kontakt email, usluga je fizičko lice (Admir Bašić), država (`country.bs` u genitivu / `country.en`), hosting (`hosting`, Contabo, za politiku privatnosti), linkovi na store. Pravne tekstove nije pregledao pravnik. Politika privatnosti opisuje i mikrofon / glas (WebRTC telefon ↔ telefon, Google STUN, ništa se ne snima), logove bez IP-a (ograničena veličina, `logging` u `backend/deploy/docker-compose.yml`) i kopije baze 14 dana.
- Brisanje naloga (`/delete-account/`): koraci u aplikaciji (Nalog → dno → Obriši nalog), šta se briše, i forma za zahtjev bez aplikacije (`ContactForm` sa stalnom temom `topic="account"` i početnim tekstom; stiže u dashboard, Kontakt).
- Aplikacija otvara `/<jezik>/privacy/` i `/<jezik>/terms/` (`WEBSITE_URL` u `app/src/config.ts`). Google Play traži URL stranice za brisanje naloga: `/bs/delete-account/` ili `/en/delete-account/`.
- Ikonice, logo i slika za dijeljenje (`opengraph-image.png`) dolaze iz `pnpm gen:icons` u `../app`.

- Spider sto crta `src/components/spider.tsx`, lepeza na početnoj je `SpiderFan`.
- Blokovi (PLAN A16 faza 5, 2026-12-14): stranica `/[lang]/blocks/` ima malu igru (`src/components/blocks-play.tsx`, 2026-12-15, kao rolne na Pickupu): prije starta animacija `BlocksBoard`, "Probaj ovdje" pokrene partiju (7 komada iz vreće, okret uz zid, brže svakih 10 redova, bodovi 100/300/500/800 × nivo, kraj kad komad ne stane), dugmad ◀ ▼ ▶ (drže se) ↻ Baci, tastatura strelice i razmak; samo proba, bez servera. Tablu animacije (9 × 18, čuvaj i sljedeća tri, komad I pada u rupu, četiri reda bljesnu i nestanu) crta `src/components/blocks.tsx` (`compact` = donjih 7 redova za karticu na početnoj), animacije `bl-*` u `globals.css`. Boja teksta `--color-blocks` je svjetlija (`#8fa9f5`) od boje aplikacije `#3d5fb8` (ta je samo u gradijentima), zbog kontrasta. Vodič kampanje Zidarka Ciglica (`zidarka` u `guides.tsx`). Ime igre nije odlučeno: radno Blokovi / Blocks, nikad "Tetris".
- Slagalica (PLAN A17, 2026-12-15): stranica `/[lang]/blockfit/` (tabla, kako se igra, bodovanje, prepreke, boosteri ↶ 🔨 🔄, kampanja, načini), tablu 8 × 8 sa ladicom crta `src/components/blockfit.tsx` (iste kocke i znakovi kao `BlockFitArt` u aplikaciji; komad uleti iz srednjeg mjesta ladice, red i kolona bljesnu i nestanu, +40; `compact` = samo tabla za karticu na početnoj), animacije `bf-*` u `globals.css`, boja teksta `--color-blockfit` (`#f39a6b`, svjetlija od `#c0582e` iz aplikacije). Vodič Drvoslav / Timber (`stolar` u `guides.tsx`). Početna kaže "Osam igara" i 297 nivoa. Ime Slagalica / Block Fit je konačno (Admir, 2026-12-15).
- `pnpm build` i `npx next typegen` pišu u `.next` dok `pnpm dev` radi: poslije toga dev server zna služiti stari CSS (nove boje iz `@theme` se ne pojave). Zaustavi dev, obriši `.next`, `npx next typegen`, pa ponovo `pnpm dev`.

## Pravila
- Bez riječi "slot" i "casino". Coinsi se mogu kupiti (paketi u storu, od 2026-11-29), ali se nikad ne mijenjaju nazad za novac (tako piše na stranici i u uslovima).
- Ne koristiti zvanične Google Play / App Store bedževe bez njihovih smjernica (sada su obična dugmad sa tekstom).
