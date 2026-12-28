# Proiect Programarea Aplicațiilor Web – Tudoroiu Carmen-Mihaela, grupa 1343a 2026-2027

## Calculul variantei

Numele meu de familie, **Tudoroiu**, are 8 litere. Așadar:

- L = 8
- 8 mod 4 = 0
- Numărul de litere este multiplu de 4, deci adunăm 1: 0 + 1 = 1

**Varianta: V1**

`css/stil1.css` va fi verde (`#66B032`, `#EBF7E3`, `#9BD770`, `#375F1B`) 
`css/stil2.css` va fi albastru (`#183BF0`, `#DDE3FD`, `#798EF6`, `#0A2299`) 
Imaginea animată (`.animata`) va avea următoarele caracteristici: 25% din lățime, 4 pași (4 secunde, câte un pas pe secundă) 
Tabelele respectă următoare structură: 80% lățime, centrate 
Câmpul numeric (D), reprezentat la mine de către preț (lei): număr > 0, cu cel mult două zecimale 

## Subiectele alese

1. **Șahul** (`pagina1.html`) – istoria jocului, piesele și valorile lor, tipuri de șah și competiții internaționale, două fotografii proprii.
2. **Formula 1** (`pagina2.html`) – prezentarea campionatului, clasamentul piloților, clasamentul constructorilor și tehnologia din spatele monoposturilor.

## Jurnal de lucru

### A. HTML

Am realizat cele patru pagini (`index.html`, `pagina1.html`, `pagina2.html`, `pagina3.html`) cu antet, meniu de navigare, conținut principal și footer.  
În `index.html` am pus descrierea site-ului și trei linkuri externe(site-ul oficial al F1, al FIDE și paltforma chess.com ), în `pagina1.html` conținut despre șah cu două liste și două fotografii proprii, iar în `pagina2.html` conținut despre Formula 1 cu două tabele cu antet, peste 5 rânduri și celule unite cu `colspan`.  
**Problemele întâlnite:** linkurile din `index.html` nu se vedeau din cauza contrastului(setasem culoarea smokewhite ca fiind culoarea background-ului inițal, iar culoarea text-ului o setasem în primă instanță ca fiind alb, deci contrastul nu exista ca link-urile referențiate de mine să fie vizibile ), iar imaginea poziționată în partea de sus a paginii `pagina2.html` se suprapunea cu tabelul ce prezintă titlul piloților.  
**Cum am rezolvat-o:** am schimbat culoarea textului din meniul nav al paginii `index.html` și am micșorat imaginea din cadrul paginii `pagina2.html.

### B. CSS

Am scris stilurile în `css/stil1.css` (verde) și `css/stil2.css` (albastru), cu schema de culori V1 pentru antet, meniu, `#main` și footer.  
Meniul este orizontal cu `display: flex`, linkurile au `:hover` și clasa `activ`, imaginile au chenar în culoarea 2, imaginea `.animata` are 25% lățime și animația `oscilatie` în 4 pași, iar tabelele au 80% lățime și sunt centrate.  
**Problema întâlnită:** logo-ul FIDE animat ieșea din pagină și se suprapunea peste logo-ul F1 deoarece, inițial, am pus logo-ul FIDE în partea din stânga, iar logo-ul F1 în cea din dreapta, astfel se producea o suprapunere la animație, iar din greșeală setasem un stilu inline care anula regula `width: 25%`.  
**Cum am rezolvat-o:** am scos stilurile inline și am pus imaginea pe propriul rând cu `display: block`, `box-sizing: border-box` și `object-fit: contain`, pentru ca aceasta să aibă suficient spațiu pentru a-și realiza animația, iar logo-ul FOmrulei 1 a fost plasat în dreptul primului header din `index.html`.

### C. JavaScript – pagini și evenimente

Am scris codul în `js/scripturi.js` și l-am legat în toate paginile: primul buton din antet schimbă `css/stil1.css` cu `css/stil2.css` și salvează alegerea în Local Storage (cheia `stil`), al doilea schimbă alternativ fundalul lui `#main`, iar fotografiile proprii devin alb-negru la `mouseover` și revin la culoare la `mouseout`.  
**Evenimentul ales la C:** click pe butonul „Adaugă paragrafele în jurul tabelului” din `pagina2.html`; cu `createElement` și `insertBefore` se adaugă un paragraf imediat înaintea primului tabel și unul imediat după el, iar a doua apariție a evenimentului nu mai adaugă paragrafe.  
**Problema întâlnită:** evenimentul ales inițial (dublu click pe tabel) nu se vedea ușor, așa că nu era clar cum se declanșează.  
**Cum am rezolvat-o:** l-am înlocuit cu un buton vizibil, stilizat în ambele teme.

### D. JavaScript – aplicația cu date (pagina 3)

Am realizat în `pagina3.html` aplicația „Colecția mea de cărți de șah”, ce prezintă autentificare cu butoanele „Înregistrare” (salvează utilizatorul în Local Storage) și „Autentificare” (verifică datele și afișează în pagină „Bun venit, …!” sau „Ne pare rău, …”), panoul de gestiune fiind ascuns până la autentificare.  
Am scris `date/date.json` cu 8 cărți (titlu, autor, editura, preț), încărcate cu `fetch` la prima deschidere și afișate în tabel; datele se salvează în Local Storage sub cheia `proiect_tudoroiu-carmen-mihaela`, iar butonul „Reîncarcă de pe server” le aduce din nou din fișier.  
Am implementat adăugarea, modificarea (formularul se completează cu datele cărții) și ștergerea cu confirmare; după fiecare operație tabelul este redesenat din tabloul `carti` cu `createElement`.  
**Validarea:** câmpurile text nu pot fi goale sau doar spații, prețul trebuie să fie număr > 0 cu cel mult 2 zecimale (verificat cu expresie regulată de tip REGEX), iar mesajele de eroare apar lângă formular fără să salveze înregistrarea greșită.  
**Problema întâlnită și soluția:** câmpul numeric permitea mai multe zecimale și browserul afișa propriile mesaje, așa că am pus `novalidate` pe formular și validare în JavaScript; `fetch` nu funcționează pe `file://`, deci pagina se testează cu Live Server.

## Probleme de deployment pe GitHub Pages
 
 **Problema întâlnită:** Site-ul afișa imaginile uriașe și nu aplica stilurile corect, deși local (Live Server) totul arăta bine. După analiză, s-a constatat că pe GitHub erau urcate versiuni vechi ale fișierelor `stil1.css`, `stil2.css` și `scripturi.js`, iar procesul de deployment (GitHub Actions) nu actualizase fișierele chiar dacă acestea apăreau în repository.
 
 **Cum am rezolvat-o:** Am actualizat fișierele CSS și JS, asigurându-mă că folderul `css` și `js` sunt în interiorul folderului `proiect`. De asemenea, am mutat dimensiunile imaginilor din stiluri inline (HTML) în fișierele CSS folosind clase specifice și proprietatea `max-width`, pentru a forța afișarea corectă indiferent de server sau rezoluția originală a imaginilor.
 
## Tehnici suplimentare folosite

- **Flexbox** – este un model de așezare în pagină care permite alinierea și distribuirea elementelor într-un container. Prin `display: flex` pe container, elementele copil devin elemente flexibile și sunt așezate implicit pe un singur rând (axa principală orizontală), putând fi aliniate pe verticală cu `align-items: center`. Proprietatea `gap` stabilește o distanță fixă între elementele flexibile fără a mai fi nevoie de margini individuale, iar `flex-wrap: wrap` permite elementelor să treacă automat pe rândul următor atunci când nu mai încap pe o singură linie, astfel încât pagina se adaptează la lățimi mai mici ale ferestrei. Am folosit Flexbox pentru meniul orizontal, pentru antetul din `index.html` (logo-ul F1 lângă text) și pentru galeria celor două fotografii din `pagina1.html`.

- **`box-sizing: border-box`** – în modul implicit (`content-box`), lățimea setată prin CSS se aplică doar conținutului, iar chenarul (`border`) și spațiul interior (`padding`) se adaugă peste ea, ceea ce poate face ca un element să fie mai lat decât procentul dorit și să iasă din container. Cu `box-sizing: border-box`, lățimea totală a elementului include conținutul, `padding`-ul și `border`-ul, deci procentul rămâne cel real. Am folosit-o la imaginea `.animata`, pentru ca lățimea de 25% să includă și chenarul.

- **`object-fit: contain`** – controlează modul în care o imagine se încadrează în dimensiunile impuse prin `width` și `height`. Valoarea `contain` mărește sau micșorează imaginea astfel încât aceasta să încapă complet în spațiul alocat, păstrându-și proporțiile originale (nu o deformează), iar eventualul spațiu rămas liber este lăsat gol. Am folosit-o la imaginea `.animata` (cu `height: 130px`), ca logo-ul FIDE să fie mai mic și să nu se deformeze, păstrând în același timp lățimea de 25% cerută de variantă.

- **`filter: grayscale(100%)`** – `filter` este o proprietate CSS care aplică un efect vizual unei imagini sau unui element. Funcția `grayscale(100%)` elimină complet saturația culorilor, transformând imaginea în alb-negru (cu 0% efectul rămâne neschimbat, cu 100% imaginea devine complet gri). Am aplicat-o din JavaScript pe fotografiile proprii la `mouseover` pentru efectul alb-negru și am scos-o cu `filter: none` la `mouseout`, când imaginea revine la culorile originale.

- **Expresii regulate** – sunt șabloane folosite pentru a verifica dacă un text respectă o anumită regulă. Expresia `/^\d+([.,]\d{1,2})?$/` verifică prețul astfel: `^` și `$` marchează începutul și sfârșitul textului (toată valoarea trebuie să respecte modelul), `\d+` cere una sau mai multe cifre pentru partea întreagă, `[.,]` acceptă punct sau virgulă ca separator zecimal, iar `\d{1,2}` cere una sau două zecimale; grupul `([.,]\d{1,2})?` este opțional datorită semnului `?`, deci prețul poate fi și un număr întreg. Am folosit expresia la validarea prețului în pagina 3, împreună cu verificarea `Number(...) > 0`.

 ## Declarația privind utilizarea instrumentelor AI 

Nu am apelat la modele de inteligență artificială în realizarea acestui proiect. Am testat fiecare modificare în browser, folosind extensia Live Server. Nu am folosit biblioteci, framework-uri sau șabloane descărcate, doar HTML, CSS și JavaScript.
