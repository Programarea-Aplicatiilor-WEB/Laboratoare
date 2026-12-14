# Proiect PAW 2026-2027 - Balan Radu - 1343A

## Varianta

Nume de familie: Balan, L = 5 litere.
V = (L mod 4) + 1 = (5 mod 4) + 1 = 1 + 1 = 2, deci varianta V2.

- stil1.css: schema albastru
- stil2.css: schema portocaliu
- imaginea animata: 20% din latime, 5 pasi
- tabelele: 90%, aliniate la dreapta
- campul numeric: an, intreg intre 1900 si anul curent

## Subiectele alese

1. Automate celulare
2. Emergenta si sisteme de particule

## A. HTML

Am facut cele 4 pagini cu aceeasi structura: div antet, meniu cu ul in nav, div main si footer.
Problema: meniul e la fel in toate paginile, dar linkul paginii curente trebuie evidentiat.
Am rezolvat punand clasa activ, in fiecare pagina, pe linkul ei.

## B. CSS

Am facut stil1.css (albastru) si stil2.css (portocaliu), cu culorile variantei pe antet, meniu, main si footer.
Meniul e pe orizontala, fara buline (inline-block), cu hover si clasa activ.
Problema: in stil2 textul alb pe portocaliu nu se citea bine.
Am pus text negru in antet si la hover, iar ca font am pus Verdana ca sa se deosebeasca de stil1.

## C. JavaScript - pagini si evenimente

Primul buton schimba href-ul de la link intre stil1 si stil2 si salveaza alegerea in Local Storage (cheia stilProiect).
Al doilea buton schimba fundalul din main intre alb si culoarea din CSS.
Problema: href-ul citit din JS era adresa completa si nu il puteam compara usor.
Am tinut numele stilului intr-o variabila si am facut href-ul din ea.

Evenimentul ales pentru pagina2.html:

## D. JavaScript - aplicatia cu date