/*
 * scripturi.js
 * Proiect PAW 2026-2027, varianta V3.
 * Diaconu Andrei Nectarie, grupa 1341.
 *
 * Butonul din antet schimbă foaia de stil și păstrează alegerea în localStorage.
 * Al doilea buton schimbă fundalul elementului #main.
 * Pe pagina2, mouseover și mouseout aplică filtrul alb-negru pe .foto-proprie,
 * iar click pe #tabel-sport inserează două paragrafe, o singură dată.
 * Pe pagina3 rulează autentificarea și colecția de filme.
 * Cheia colecției: proiect_diaconu-andrei-nectarie
 */

var CHEIE_STIL = "stil_activ_diaconu";
var CHEIE_FUNDAL = "fundal_main_diaconu";
var CHEIE_UTILIZATOR = "utilizator_diaconu_andrei";
var CHEIE_FILME = "proiect_diaconu-andrei-nectarie";

var listaFilme = [];
var indexEditare = -1;

function citesteLocal(cheie) {
  try {
    return localStorage.getItem(cheie);
  } catch (eroare) {
    return null;
  }
}

function salveazaLocal(cheie, valoare) {
  try {
    localStorage.setItem(cheie, valoare);
    return true;
  } catch (eroare) {
    return false;
  }
}

function caleStilCurenta() {
  var linkStil = document.getElementById("stil-activ");
  var href = linkStil.getAttribute("href");
  if (href !== null && href.indexOf("stil2.css") !== -1) {
    return "css/stil2.css";
  }
  return "css/stil1.css";
}

function aplicaStilSalvat() {
  var stilSalvat = citesteLocal(CHEIE_STIL);
  if (stilSalvat === "css/stil1.css" || stilSalvat === "css/stil2.css") {
    document.getElementById("stil-activ").setAttribute("href", stilSalvat);
  }
}

function schimbaStil() {
  var linkStil = document.getElementById("stil-activ");
  var nou = "css/stil1.css";
  if (caleStilCurenta() === "css/stil1.css") {
    nou = "css/stil2.css";
  }
  linkStil.setAttribute("href", nou);
  salveazaLocal(CHEIE_STIL, nou);
  actualizeazaStareStil();
}

function aplicaFundalSalvat() {
  var fundalSalvat = citesteLocal(CHEIE_FUNDAL);
  var zona = document.getElementById("main");
  if (fundalSalvat === "alternativ") {
    zona.classList.add("fundal-alternativ");
  } else {
    zona.classList.remove("fundal-alternativ");
  }
}

function schimbaFundalMain() {
  var zona = document.getElementById("main");
  if (zona.classList.contains("fundal-alternativ")) {
    zona.classList.remove("fundal-alternativ");
    salveazaLocal(CHEIE_FUNDAL, "implicit");
  } else {
    zona.classList.add("fundal-alternativ");
    salveazaLocal(CHEIE_FUNDAL, "alternativ");
  }
  actualizeazaStareStil();
}

function actualizeazaStareStil() {
  var paragraf = document.getElementById("stare-stil");
  if (paragraf === null) {
    return;
  }
  var numeStil = "portocaliu (stil1.css)";
  if (caleStilCurenta() === "css/stil2.css") {
    numeStil = "mov (stil2.css)";
  }
  var numeFundal = "implicit";
  if (document.getElementById("main").classList.contains("fundal-alternativ")) {
    numeFundal = "alternativ";
  }
  paragraf.textContent = "Stil activ: " + numeStil + ". Fundalul zonei principale: " + numeFundal + ".";
}

function pregatestePozeProprii() {
  var poze = document.querySelectorAll(".foto-proprie");
  var i;
  for (i = 0; i < poze.length; i++) {
    poze[i].addEventListener("mouseover", function () {
      this.style.filter = "grayscale(100%)";
    });
    poze[i].addEventListener("mouseout", function () {
      this.style.filter = "grayscale(0%)";
    });
  }
}

function laClickTabelSport() {
  var tabel = document.getElementById("tabel-sport");
  if (tabel.getAttribute("data-paragrafe-adaugate") === "da") {
    return;
  }

  var paragrafInainte = document.createElement("p");
  paragrafInainte.className = "paragraf-js";
  paragrafInainte.textContent = "Paragraf adăugat cu JS înaintea tabelului - Diaconu Andrei Nectarie";

  var paragrafDupa = document.createElement("p");
  paragrafDupa.className = "paragraf-js";
  paragrafDupa.textContent = "Paragraf adăugat cu JS după tabel - Diaconu Andrei Nectarie";

  tabel.parentNode.insertBefore(paragrafInainte, tabel);
  tabel.parentNode.insertBefore(paragrafDupa, tabel.nextSibling);
  tabel.setAttribute("data-paragrafe-adaugate", "da");
}

function afiseazaMesaj(idElement, text, esteEroare) {
  var element = document.getElementById(idElement);
  if (element === null) {
    return;
  }
  element.textContent = text;
  if (text === "") {
    element.className = "";
    return;
  }
  if (esteEroare === true) {
    element.className = "mesaj-eroare";
  } else {
    element.className = "mesaj-succes";
  }
}

function inregistreazaUtilizator() {
  var nume = document.getElementById("nume-utilizator").value.trim();
  var parola = document.getElementById("parola").value;
  if (nume === "" || parola.trim() === "") {
    afiseazaMesaj("mesaj-auth", "Ne pare rău, completează numele de utilizator și parola.", true);
    return;
  }

  var utilizator = {
    nume: nume,
    parola: parola
  };
  var salvat = salveazaLocal(CHEIE_UTILIZATOR, JSON.stringify(utilizator));
  if (salvat === false) {
    afiseazaMesaj("mesaj-auth", "Ne pare rău, browserul nu a putut salva contul.", true);
    return;
  }
  afiseazaMesaj("mesaj-auth", "Contul a fost înregistrat. Te poți autentifica.", false);
}

function autentificaUtilizator() {
  var nume = document.getElementById("nume-utilizator").value.trim();
  var parola = document.getElementById("parola").value;
  if (nume === "" || parola.trim() === "") {
    afiseazaMesaj("mesaj-auth", "Ne pare rău, completează numele de utilizator și parola.", true);
    return;
  }

  var textUtilizator = citesteLocal(CHEIE_UTILIZATOR);
  if (textUtilizator === null) {
    afiseazaMesaj("mesaj-auth", "Ne pare rău, nu există un cont înregistrat. Apasă mai întâi pe Înregistrare.", true);
    return;
  }

  var utilizator;
  try {
    utilizator = JSON.parse(textUtilizator);
  } catch (eroare) {
    afiseazaMesaj("mesaj-auth", "Ne pare rău, contul salvat nu poate fi citit. Înregistrează-te din nou.", true);
    return;
  }

  if (utilizator.nume === nume && utilizator.parola === parola) {
    afiseazaMesaj("mesaj-auth", "Bine ai venit, " + utilizator.nume + "!", false);
    document.getElementById("zona-aplicatie").style.display = "block";
    incarcaFilmeDupaAutentificare();
  } else {
    afiseazaMesaj("mesaj-auth", "Ne pare rău, numele de utilizator sau parola nu sunt corecte.", true);
  }
}

function incarcaFilmeDupaAutentificare() {
  var textSalvat = citesteLocal(CHEIE_FILME);
  if (textSalvat === null || textSalvat === "") {
    aduFilmeDePeServer(false);
    return;
  }

  try {
    var filme = JSON.parse(textSalvat);
    if (typeof filme.length !== "number") {
      aduFilmeDePeServer(false);
      return;
    }
    listaFilme = filme;
    deseneazaTabelFilme();
  } catch (eroare) {
    aduFilmeDePeServer(false);
  }
}

function aduFilmeDePeServer(esteReincarcare) {
  fetch("date/date.json", { cache: "no-store" })
    .then(function (raspuns) {
      if (raspuns.ok === false) {
        throw new Error("citire");
      }
      return raspuns.json();
    })
    .then(function (filme) {
      if (typeof filme.length !== "number") {
        throw new Error("format");
      }
      listaFilme = filme;
      var salvat = salveazaLocal(CHEIE_FILME, JSON.stringify(listaFilme));
      indexEditare = -1;
      curataFormularFilm();
      document.getElementById("btn-salveaza-film").textContent = "Adaugă film";
      deseneazaTabelFilme();
      if (salvat === false) {
        afiseazaMesaj("mesaj-film", "Ne pare rău, lista nu a putut fi salvată în browser.", true);
        return;
      }
      if (esteReincarcare === true) {
        afiseazaMesaj("mesaj-film", "Colecția a fost reîncărcată de pe server.", false);
      } else {
        afiseazaMesaj("mesaj-film", "Filmele au fost încărcate din date.json și salvate în browser.", false);
      }
    })
    .catch(function () {
      afiseazaMesaj("mesaj-film", "Ne pare rău, fișierul cu filme nu a putut fi citit.", true);
    });
}

function curataFormularFilm() {
  document.getElementById("titlu-film").value = "";
  document.getElementById("regizor-film").value = "";
  document.getElementById("gen-film").value = "";
  document.getElementById("nota-film").value = "";
}

function salveazaFilm() {
  var titlu = document.getElementById("titlu-film").value.trim();
  var regizor = document.getElementById("regizor-film").value.trim();
  var gen = document.getElementById("gen-film").value.trim();
  var nota = Number(document.getElementById("nota-film").value);

  if (titlu === "" || regizor === "" || gen === "") {
    afiseazaMesaj("mesaj-film", "Titlul, regizorul și genul nu pot fi goale sau formate doar din spații.", true);
    return;
  }

  if (!(Number.isInteger(nota) && nota >= 1 && nota <= 10)) {
    afiseazaMesaj("mesaj-film", "Nota trebuie să fie un număr întreg între 1 și 10.", true);
    return;
  }

  var film = {
    titlu: titlu,
    regizor: regizor,
    gen: gen,
    nota: nota
  };

  if (indexEditare === -1) {
    listaFilme.push(film);
    afiseazaMesaj("mesaj-film", "Filmul a fost adăugat în colecție.", false);
  } else {
    if (indexEditare < 0 || indexEditare >= listaFilme.length) {
      indexEditare = -1;
      afiseazaMesaj("mesaj-film", "Ne pare rău, filmul editat nu mai este în listă.", true);
      return;
    }
    listaFilme[indexEditare] = film;
    indexEditare = -1;
    document.getElementById("btn-salveaza-film").textContent = "Adaugă film";
    afiseazaMesaj("mesaj-film", "Filmul a fost modificat.", false);
  }

  var salvat = salveazaLocal(CHEIE_FILME, JSON.stringify(listaFilme));
  curataFormularFilm();
  deseneazaTabelFilme();
  if (salvat === false) {
    afiseazaMesaj("mesaj-film", "Ne pare rău, modificarea nu a putut fi salvată în browser.", true);
  }
}

function incepeModificare(index) {
  if (index < 0 || index >= listaFilme.length) {
    return;
  }
  var film = listaFilme[index];
  indexEditare = index;
  document.getElementById("titlu-film").value = film.titlu;
  document.getElementById("regizor-film").value = film.regizor;
  document.getElementById("gen-film").value = film.gen;
  document.getElementById("nota-film").value = film.nota;
  document.getElementById("btn-salveaza-film").textContent = "Salvează modificările";
  afiseazaMesaj("mesaj-film", "Modifici filmul: " + film.titlu + ".", false);
  document.getElementById("titlu-film").focus();
}

function stergeFilm(index) {
  if (index < 0 || index >= listaFilme.length) {
    return;
  }
  var film = listaFilme[index];
  var confirmare = confirm("Sigur vrei să ștergi filmul „" + film.titlu + "”?");
  if (confirmare === false) {
    return;
  }

  var listaNoua = [];
  var i;
  for (i = 0; i < listaFilme.length; i++) {
    if (i !== index) {
      listaNoua.push(listaFilme[i]);
    }
  }
  listaFilme = listaNoua;

  if (indexEditare === index) {
    indexEditare = -1;
    curataFormularFilm();
    document.getElementById("btn-salveaza-film").textContent = "Adaugă film";
  } else if (indexEditare > index) {
    indexEditare = indexEditare - 1;
  }

  salveazaLocal(CHEIE_FILME, JSON.stringify(listaFilme));
  deseneazaTabelFilme();
  afiseazaMesaj("mesaj-film", "Filmul a fost șters din colecție.", false);
}

function anuleazaEditarea() {
  var eraEditare = indexEditare !== -1;
  indexEditare = -1;
  curataFormularFilm();
  document.getElementById("btn-salveaza-film").textContent = "Adaugă film";
  if (eraEditare === true) {
    afiseazaMesaj("mesaj-film", "Editarea a fost anulată.", false);
  } else {
    afiseazaMesaj("mesaj-film", "Formularul a fost golit.", false);
  }
}

function creeazaButonActiune(text, index, functie) {
  var buton = document.createElement("button");
  buton.type = "button";
  buton.textContent = text;
  buton.setAttribute("data-index", String(index));
  buton.addEventListener("click", function () {
    var pozitie = Number(this.getAttribute("data-index"));
    functie(pozitie);
  });
  return buton;
}

function deseneazaTabelFilme() {
  var corp = document.getElementById("corp-tabel-filme");
  while (corp.firstChild !== null) {
    corp.removeChild(corp.firstChild);
  }

  if (listaFilme.length === 0) {
    var randGol = document.createElement("tr");
    var celulaGoala = document.createElement("td");
    celulaGoala.colSpan = 5;
    celulaGoala.textContent = "Nu există filme în colecție.";
    randGol.appendChild(celulaGoala);
    corp.appendChild(randGol);
    return;
  }

  var i;
  for (i = 0; i < listaFilme.length; i++) {
    var film = listaFilme[i];
    var rand = document.createElement("tr");

    var tdTitlu = document.createElement("td");
    tdTitlu.textContent = film.titlu;
    var tdRegizor = document.createElement("td");
    tdRegizor.textContent = film.regizor;
    var tdGen = document.createElement("td");
    tdGen.textContent = film.gen;
    var tdNota = document.createElement("td");
    tdNota.className = "nota";
    tdNota.textContent = String(film.nota);

    var tdActiuni = document.createElement("td");
    tdActiuni.className = "actiuni";
    tdActiuni.appendChild(creeazaButonActiune("Modifică", i, incepeModificare));
    tdActiuni.appendChild(creeazaButonActiune("Șterge", i, stergeFilm));

    rand.appendChild(tdTitlu);
    rand.appendChild(tdRegizor);
    rand.appendChild(tdGen);
    rand.appendChild(tdNota);
    rand.appendChild(tdActiuni);
    corp.appendChild(rand);
  }
}

function pregatesteAplicatia() {
  document.getElementById("btn-inregistrare").addEventListener("click", inregistreazaUtilizator);
  document.getElementById("form-auth").addEventListener("submit", function (eveniment) {
    eveniment.preventDefault();
    autentificaUtilizator();
  });
  document.getElementById("form-film").addEventListener("submit", function (eveniment) {
    eveniment.preventDefault();
    salveazaFilm();
  });
  document.getElementById("btn-anuleaza-editare").addEventListener("click", anuleazaEditarea);
  document.getElementById("btn-reincarca").addEventListener("click", function () {
    aduFilmeDePeServer(true);
  });
}

function porneste() {
  aplicaStilSalvat();
  aplicaFundalSalvat();
  actualizeazaStareStil();

  var butonStil = document.getElementById("btn-schimba-stil");
  var butonFundal = document.getElementById("btn-schimba-fundal");
  if (butonStil !== null) {
    butonStil.addEventListener("click", schimbaStil);
  }
  if (butonFundal !== null) {
    butonFundal.addEventListener("click", schimbaFundalMain);
  }

  
  pregatestePozeProprii();

  var tabelSport = document.getElementById("tabel-sport");
  if (tabelSport !== null) {
    tabelSport.addEventListener("click", laClickTabelSport);
  }

  if (document.getElementById("zona-auth") !== null) {
    pregatesteAplicatia();
  }
}

porneste();
