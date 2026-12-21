const linkStil = document.getElementById("stil-activ");
const butonTema = document.getElementById("btn-tema");

const sectiuneMain = document.getElementById("main");
const culoareFundalAlternativa = "#FEF9E7";

function schimbaFundalMain() {
    if (!sectiuneMain) return;

    if (sectiuneMain.style.backgroundColor === "") {
        sectiuneMain.style.backgroundColor = culoareFundalAlternativa;
    } else {
        sectiuneMain.style.backgroundColor = "";
    }
}


function actualizeazaTextButon(fisierStil) {
    if (!butonTema) return;
    if (fisierStil === "css/stil2.css") {
        butonTema.textContent = "Schimbă tema (Verde)";
    } else {
        butonTema.textContent = "Schimbă tema (Albastru)";
    }
}

// aplica tema salvata cand se incarcă pagina
const temaSalvata = localStorage.getItem("tema");
if (temaSalvata && linkStil) {
    linkStil.setAttribute("href", temaSalvata);
    actualizeazaTextButon(temaSalvata);
}

function schimbaTema() {
    if (!linkStil) return;
    const stilCurent = linkStil.getAttribute("href");
    const stilNou = (stilCurent === "css/stil1.css") ? "css/stil2.css" : "css/stil1.css";

    linkStil.setAttribute("href", stilNou);
    localStorage.setItem("tema", stilNou);
    actualizeazaTextButon(stilNou);
} 

const fotografiiProprii = document.querySelectorAll(".foto-proprie");

for (let i = 0; i < fotografiiProprii.length; i++) {
    fotografiiProprii[i].addEventListener("mouseover", function () {
        this.style.filter = "grayscale(100%)";
    });

    fotografiiProprii[i].addEventListener("mouseout", function () {
        this.style.filter = "none";
    });
}

const tabelAnimale = document.querySelector("table");
let paragrafeAdaugate = false;

if (tabelAnimale && window.location.pathname.includes("pagina2.html")) {
    tabelAnimale.addEventListener("click", function () {
        if (paragrafeAdaugate) return;

        const pInainte = document.createElement("p");
        pInainte.textContent = "Paragraf adăugat cu JS înaintea tabelului - Badea Alexandra";
        tabelAnimale.before(pInainte);

        const pDupa = document.createElement("p");
        pDupa.textContent = "Paragraf adăugat cu JS după tabel - Badea Alexandra";
        tabelAnimale.after(pDupa);

        paragrafeAdaugate = true;
    });
}

// Autentificare (pagina3.html) 
const sectiuneAutentificare = document.getElementById("sectiune-autentificare");
const sectiuneGestiune = document.getElementById("sectiune-gestiune");
const formAuth = document.getElementById("form-auth");
const inputUtilizator = document.getElementById("utilizator");
const inputParola = document.getElementById("parola");
const btnInregistrare = document.getElementById("btn-inregistrare");
const btnDeconectare = document.getElementById("btn-deconectare");
const mesajAuth = document.getElementById("mesaj-auth");
const numeUtilizatorActiv = document.getElementById("nume-utilizator-activ");

const CHEIE_UTILIZATORI = "utilizatori_trasee";

function citesteUtilizatori() {
    const text = localStorage.getItem(CHEIE_UTILIZATORI);
    if (text) {
        return JSON.parse(text);
    }
    return [];
}

function afiseazaMesajAuth(text, esteSucces) {
    mesajAuth.textContent = text;
    if (esteSucces) {
        mesajAuth.style.color = "green";
    } else {
        mesajAuth.style.color = "red";
    }
}

if (formAuth && sectiuneAutentificare && sectiuneGestiune) {
    btnInregistrare.addEventListener("click", function () {
        const user = inputUtilizator.value.trim();
        const parola = inputParola.value;

        if (user === "" || parola.trim() === "") {
            afiseazaMesajAuth("Completează atât utilizatorul, cât și parola!", false);
            return;
        }

        const utilizatori = citesteUtilizatori();
        for (let i = 0; i < utilizatori.length; i++) {
            if (utilizatori[i].utilizator === user) {
                afiseazaMesajAuth("Acest utilizator există deja!", false);
                return;
            }
        }

        utilizatori.push({ utilizator: user, parola: parola });
        localStorage.setItem(CHEIE_UTILIZATORI, JSON.stringify(utilizatori));
        afiseazaMesajAuth("Cont creat cu succes! Acum apasă Autentificare.", true);
    });

    formAuth.addEventListener("submit", function (event) {
        event.preventDefault();

        const user = inputUtilizator.value.trim();
        const parola = inputParola.value;

        if (user === "" || parola.trim() === "") {
            afiseazaMesajAuth("Completează atât utilizatorul, cât și parola!", false);
            return;
        }

        const utilizatori = citesteUtilizatori();
        let gasit = false;

        for (let i = 0; i < utilizatori.length; i++) {
            if (utilizatori[i].utilizator === user && utilizatori[i].parola === parola) {
                gasit = true;
                break;
            }
        }

        if (!gasit) {
            afiseazaMesajAuth("Utilizator sau parolă greșită!", false);
            return;
        }

        mesajAuth.textContent = "";
        inputParola.value = "";
        numeUtilizatorActiv.textContent = user;
        sectiuneAutentificare.style.display = "none";
        sectiuneGestiune.style.display = "block";
    });

    btnDeconectare.addEventListener("click", function () {
        sectiuneGestiune.style.display = "none";
        sectiuneAutentificare.style.display = "block";
        inputUtilizator.value = "";
        inputParola.value = "";
        numeUtilizatorActiv.textContent = "";
        mesajAuth.textContent = "";
    });
}
//  Date initiale si afisare tabel (pagina3.html)
const corpTabelTrasee = document.getElementById("corp-tabel-trasee");
const btnReincarca = document.getElementById("btn-reincarca");
const mesajFormular = document.getElementById("mesaj-formular");

const CHEIE_DATE = "proiect_badea-alexandra";
let listaTrasee = [];

function afiseazaMesajFormular(text, esteSucces) {
    if (!mesajFormular) return;
    mesajFormular.textContent = text;
    mesajFormular.style.color = esteSucces ? "green" : "red";
}

function adaugaCelula(rand, valoare) {
    const celula = document.createElement("td");
    celula.textContent = valoare;
    rand.appendChild(celula);
}

function afiseazaTabelTrasee() {
    if (!corpTabelTrasee) return;
    corpTabelTrasee.innerHTML = "";

    for (let i = 0; i < listaTrasee.length; i++) {
        const t = listaTrasee[i];
        const rand = document.createElement("tr");

        adaugaCelula(rand, t.traseu);
        adaugaCelula(rand, t.zona);
        adaugaCelula(rand, t.animale);
        adaugaCelula(rand, t.acces);
        adaugaCelula(rand, t.dificultate);
        adaugaCelula(rand, Number(t.pret).toFixed(2));

        const celulaActiuni = document.createElement("td");

        const btnEditeaza = document.createElement("button");
        btnEditeaza.type = "button";
        btnEditeaza.textContent = "Editează";
        btnEditeaza.className = "btn-editeaza";
        btnEditeaza.addEventListener("click", function () {
            incepeEditare(i);
        });

        const btnSterge = document.createElement("button");
        btnSterge.type = "button";
        btnSterge.textContent = "Șterge";
        btnSterge.className = "btn-sterge";
        btnSterge.addEventListener("click", function () {
            stergeTraseu(i);
        });

        celulaActiuni.appendChild(btnEditeaza);
        celulaActiuni.appendChild(document.createTextNode(" "));
        celulaActiuni.appendChild(btnSterge);
        rand.appendChild(celulaActiuni);

        corpTabelTrasee.appendChild(rand);
    }
}
function incarcaDePeServer(afiseazaMesaj) {
    fetch("date/date.json", { cache: "no-store" })
        .then(function (raspuns) {
            if (!raspuns.ok) {
                throw new Error("Nu s-a putut încărca date/date.json");
            }
            return raspuns.json();
        })
        .then(function (date) {
            listaTrasee = date;
            localStorage.setItem(CHEIE_DATE, JSON.stringify(listaTrasee));
            afiseazaTabelTrasee();

            if (afiseazaMesaj) {
                afiseazaMesajFormular("Datele au fost reîncărcate din date/date.json.", true);
            }
        })
        .catch(function (eroare) {
            console.error(eroare);
            afiseazaMesajFormular("Eroare la citirea date/date.json. Asigură-te că deschizi pagina prin Live Server.", false);
        });
}

function initializeazaTrasee() {
    const dateSalvate = localStorage.getItem(CHEIE_DATE);

    if (dateSalvate) {
        try {
            listaTrasee = JSON.parse(dateSalvate);
            afiseazaTabelTrasee();
            return;
        } catch (eroare) {
            console.error("Date corupte în localStorage:", eroare);
        }
    }

    incarcaDePeServer(false);
}

if (corpTabelTrasee && btnReincarca) {
    initializeazaTrasee();

    btnReincarca.addEventListener("click", function () {
        incarcaDePeServer(true);
    });
}
//  Validare formular trasee (pagina3.html)
const formTraseu = document.getElementById("form-traseu");
const campTraseu = document.getElementById("camp-traseu");
const campZona = document.getElementById("camp-zona");
const campAnimale = document.getElementById("camp-animale");
const campAcces = document.getElementById("camp-acces");
const campDificultate = document.getElementById("camp-dificultate");
const campPret = document.getElementById("camp-pret");

const eroareTraseu = document.getElementById("eroare-traseu");
const eroareZona = document.getElementById("eroare-zona");
const eroareAnimale = document.getElementById("eroare-animale");
const eroareAcces = document.getElementById("eroare-acces");
const eroareDificultate = document.getElementById("eroare-dificultate");
const eroarePret = document.getElementById("eroare-pret");

function seteazaEroare(elementEroare, mesaj) {
    if (!elementEroare) return;
    elementEroare.textContent = mesaj;
    elementEroare.style.color = "red";
    elementEroare.style.marginLeft = "8px";
}

function golesteErori() {
    seteazaEroare(eroareTraseu, "");
    seteazaEroare(eroareZona, "");
    seteazaEroare(eroareAnimale, "");
    seteazaEroare(eroareAcces, "");
    seteazaEroare(eroareDificultate, "");
    seteazaEroare(eroarePret, "");
}

function valideazaFormularTraseu() {
    golesteErori();
    let esteValid = true;

    if (campTraseu.value.trim() === "") {
        seteazaEroare(eroareTraseu, "Introdu numele traseului!");
        esteValid = false;
    }

    if (campZona.value.trim() === "") {
        seteazaEroare(eroareZona, "Introdu zona montană!");
        esteValid = false;
    }

    if (campAnimale.value.trim() === "") {
        seteazaEroare(eroareAnimale, "Introdu cel puțin un animal observabil!");
        esteValid = false;
    }

    if (campAcces.value.trim() === "") {
        seteazaEroare(eroareAcces, "Introdu modalitatea de acces!");
        esteValid = false;
    }

    if (campDificultate.value === "") {
        seteazaEroare(eroareDificultate, "Alege dificultatea!");
        esteValid = false;
    }

    const pretText = campPret.value.trim();

    if (pretText === "") {
        seteazaEroare(eroarePret, "Introdu costul estimat!");
        esteValid = false;
    } else if (pretText.includes(",")) {
        seteazaEroare(eroarePret, "Folosește punctul (.) pentru zecimale, ex: 120.50!");
        esteValid = false;
    } else if (!/^-?\d+(\.\d+)?$/.test(pretText)) {
        seteazaEroare(eroarePret, "Introdu un număr valid (ex: 120.50)!");
        esteValid = false;
    } else if (Number(pretText) <= 0) {
        seteazaEroare(eroarePret, "Costul trebuie să fie mai mare decât 0!");
        esteValid = false;
    } else if (!/^\d+(\.\d{1,2})?$/.test(pretText)) {
        seteazaEroare(eroarePret, "Costul poate avea cel mult două zecimale!");
        esteValid = false;
    }

    return esteValid;
}

// ===== PARTEA D: Operatii CRUD si salvare localStorage (pagina3.html) =====
const indexEditare = document.getElementById("index-editare");
const btnSalvare = document.getElementById("btn-salvare");
const btnAnuleaza = document.getElementById("btn-anuleaza");

function salveazaTrasee() {
    localStorage.setItem(CHEIE_DATE, JSON.stringify(listaTrasee));
}

function reseteazaFormularTraseu() {
    formTraseu.reset();
    indexEditare.value = "";
    btnSalvare.textContent = "Adaugă traseu";
    btnAnuleaza.style.display = "none";
    golesteErori();
}

function incepeEditare(index) {
    const t = listaTrasee[index];
    if (!t) return;

    campTraseu.value = t.traseu;
    campZona.value = t.zona;
    campAnimale.value = t.animale;
    campAcces.value = t.acces;
    campDificultate.value = t.dificultate;
    campPret.value = Number(t.pret).toFixed(2);

    indexEditare.value = String(index);
    btnSalvare.textContent = "Salvează modificările";
    btnAnuleaza.style.display = "inline-block";
    golesteErori();
    afiseazaMesajFormular("Modifici traseul: " + t.traseu, true);
    campTraseu.focus();
}

function stergeTraseu(index) {
    const t = listaTrasee[index];
    if (!t) return;

    const confirmat = confirm('Sigur vrei să ștergi traseul "' + t.traseu + '"?');
    if (!confirmat) return;

    listaTrasee.splice(index, 1);
    salveazaTrasee();
    afiseazaTabelTrasee();

    if (indexEditare.value !== "") {
        reseteazaFormularTraseu();
    }

    afiseazaMesajFormular("Traseul a fost șters.", true);
}

if (formTraseu && indexEditare && btnSalvare && btnAnuleaza) {
    formTraseu.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!valideazaFormularTraseu()) {
            afiseazaMesajFormular("Corectează câmpurile marcate cu roșu!", false);
            return;
        }

        const traseuNou = {
            traseu: campTraseu.value.trim(),
            zona: campZona.value.trim(),
            animale: campAnimale.value.trim(),
            acces: campAcces.value.trim(),
            dificultate: campDificultate.value,
            pret: Number(campPret.value.trim())
        };

        if (indexEditare.value === "") {
            listaTrasee.push(traseuNou);
            afiseazaMesajFormular("Traseul a fost adăugat cu succes!", true);
        } else {
            const index = Number(indexEditare.value);
            listaTrasee[index] = traseuNou;
            afiseazaMesajFormular("Traseul a fost modificat cu succes!", true);
        }

        salveazaTrasee();
        afiseazaTabelTrasee();
        reseteazaFormularTraseu();
    });

    btnAnuleaza.addEventListener("click", function () {
        reseteazaFormularTraseu();
        afiseazaMesajFormular("Editarea a fost anulată.", true);
    });
}
