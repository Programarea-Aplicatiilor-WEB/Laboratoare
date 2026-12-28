# Programarea Aplicațiilor Web 2026-2027

Proiect de laborator, doar HTML, CSS și JavaScript.
Student: **Diaconu Andrei Nectarie**, grupa **1341**.

## Calculul variantei

Numele de familie **Diaconu** are **L = 7** litere.
V = (L mod 4) + 0 = (7 mod 4) + 0 = 3.
Varianta este **V3**: portocaliu / mov, animație de 30% în 3 pași, tabele de 70% aliniate la stânga, câmp numeric de tip **notă** (1–10).

## Subiecte alese

1. **Cinematografie** (`pagina1.html`): evoluția filmului, regia și producția.
2. **Sport și handbal** (`pagina2.html`): reguli, posturi și roluri tactice, cu fotografii proprii.

**Eveniment ales:** `click` pe tabelul din `pagina2.html` (`#tabel-sport`).

## A. HTML

Cele patru pagini au același schelet: `#stil-activ`, antet cu două butoane, meniu cu clasa `activ` doar pe pagina curentă, `#main`, subsolul cerut și `js/scripturi.js`. Indexul are prezentarea, logo-ul, imaginea animată și trei legături externe cu `target="_blank"`. Pagina de cinema are `h2` și `h3`, liste și două imagini color, iar pagina de handbal are fotografiile `.foto-proprie` și tabelul `#tabel-sport` cu `thead`, `tbody`, `rowspan` și `colspan`.
Problemă: o cale care începe cu `/` se rupe pe GitHub Pages, iar celulele cu `colspan` și `rowspan` pot decala coloanele tabelului.
Rezolvare: am folosit doar căi relative (`css/stil1.css`, `img/...`), am pus `colspan="4"` pe rândul separator și am omis celula duplicată pe rândul acoperit de `rowspan="2"`.

## B. CSS

`stil1.css` folosește schema portocaliu, iar `stil2.css` schema mov. Meniul nu are buline, linkurile sunt stilizate ca butoane, iar `:hover` și `.activ` se disting clar. Chenarul imaginilor este 5px, respectiv 10px, în culoarea 2. Animația este `oscilare 3s steps(3) infinite alternate`, iar tabelele au lățimea 70%, aliniere la stânga, `border-collapse` și rânduri alternate cu `nth-child`.
Problemă: `margin-left: 100%` scotea din pagină o imagine lată de 30%.
Rezolvare: cadrul final din `@keyframes` este setat la `margin-left: 70%`, astfel încât imaginea se oprește exact la marginea dreaptă a paginii.

## C. JavaScript — pagini și evenimente

Butonul de stil schimbă atributul `href` al `#stil-activ` între cele două foi CSS și păstrează alegerea în `localStorage`. Al doilea buton alternează clasa `fundal-alternativ` pe `#main`. Pozele proprii folosesc `mouseover` și `mouseout` pentru efectul alb-negru (`grayscale`). Evenimentul ales este `click` pe `#tabel-sport` din `pagina2.html`: primul click inserează cele două paragrafe cerute înainte și după tabel, iar următoarele nu mai adaugă nimic.
Problemă: proprietatea `.href` a elementului `<link>` returnează calea absolută, ceea ce strica comparația dintre fișierele CSS.
Rezolvare: calea stilului se citește și se modifică exclusiv prin `getAttribute("href")` și `setAttribute("href")`.

## D. JavaScript — aplicația cu date

Formularul de autentificare salvează și verifică utilizatorul în `localStorage`, afișând mesajele în pagină și deblocând secțiunea de gestiune. Colecția de filme se încarcă inițial cu `fetch` din `date/date.json` dacă lipsește cheia `proiect_diaconu-andrei-nectarie`. Operațiile de adăugare, modificare și ștergere (cu `confirm`) actualizează tabloul, redesenează tabelul și salvează în `localStorage`, iar butonul de reîncărcare readuce datele inițiale.
Problemă: `Number("")` este evaluat ca `0` și trecea de verificarea `Number.isInteger`, iar câmpurile completate doar cu spații erau acceptate.
Rezolvare: am folosit `.trim()` pe toate câmpurile text și am verificat ca nota să fie întreg și strict în intervalul 1–10; la eroare se afișează mesaj lângă formular fără a salva.

## Fișiere

- `index.html`, `pagina1.html`, `pagina2.html`, `pagina3.html`
- `css/stil1.css`, `css/stil2.css`
- `js/scripturi.js`
- `date/date.json` — 8 filme (`titlu`, `regizor`, `gen`, `nota`)
- `img/` — imaginile proiectului și fotografiile proprii (`foto-proprie-1.jpg`, `foto-proprie-2.jpg`)

Chei `localStorage`: `stil_activ_diaconu`, `fundal_main_diaconu`, `utilizator_diaconu_andrei`, `proiect_diaconu-andrei-nectarie`.

## Declarație privind utilizarea instrumentelor AI

Pe parcursul realizării proiectului am utilizat un asistent bazat pe inteligență artificială strict pentru consultare punctuală, verificarea sintaxei CSS/JavaScript (de exemplu, ajustarea animației `@keyframes` în pași și a regulilor de validare a formularului) și corectarea unor erori din consolă. Structura paginilor, textele în limba română, fotografiile personale și logica de funcționare au fost realizate, testate și înțelese de mine, folosind exclusiv tehnicile studiate la laboratoare.

Diaconu Andrei Nectarie, grupa 1341