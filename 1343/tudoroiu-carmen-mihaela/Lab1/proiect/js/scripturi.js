const linkStil = document.getElementById("stylesheet");
const btnStil = document.getElementById("btn-stil");

const stilSalvat = localStorage.getItem("stil");
if (stilSalvat !== null) {
    linkStil.setAttribute("href", stilSalvat);
}

if (btnStil) {
    btnStil.addEventListener("click", function () {
        const stilCurent = linkStil.getAttribute("href");
        const stilNou = stilCurent === "css/stil1.css" ? "css/stil2.css" : "css/stil1.css";
        linkStil.setAttribute("href", stilNou);
        localStorage.setItem("stil", stilNou);
    });
}

const btnFundal = document.getElementById("btn-fundal");
const main = document.getElementById("main");
const culoriFundal = ["#F4ECF7", "#FDF2E9"];
let indexCuloare = 0;

if (btnFundal) {
    btnFundal.addEventListener("click", function () {
        main.style.backgroundColor = culoriFundal[indexCuloare];
        indexCuloare = (indexCuloare + 1) % culoriFundal.length;
    });
}

const fotografiiProprii = document.querySelectorAll('img[src*="fotoproprie"]');

fotografiiProprii.forEach(function (foto) {
    foto.addEventListener("mouseover", function () {
        foto.style.filter = "grayscale(100%)";
    });
    foto.addEventListener("mouseout", function () {
        foto.style.filter = "none";
    });
});

const btnParagrafe = document.getElementById("btn-paragrafe");

if (btnParagrafe) {
    btnParagrafe.addEventListener("click", function () {
        if (document.getElementById("paragraf-inainte")) {
            return;
        }

        const tabel = document.querySelector("#main table");

        const paragrafInainte = document.createElement("p");
        paragrafInainte.id = "paragraf-inainte";
        paragrafInainte.textContent = "Paragraf adăugat cu JS înaintea tabelului – Tudoroiu Carmen-Mihaela";
        tabel.parentNode.insertBefore(paragrafInainte, tabel);

        const paragrafDupa = document.createElement("p");
        paragrafDupa.id = "paragraf-dupa";
        paragrafDupa.textContent = "Paragraf adăugat cu JS după tabel – Tudoroiu Carmen-Mihaela";
        tabel.parentNode.insertBefore(paragrafDupa, tabel.nextSibling);
    });
}

const formAutentificare = document.getElementById("form-autentificare");
const panouGestiune = document.getElementById("panou-gestiune");

if (formAutentificare && panouGestiune) {
    const CHEIE_UTILIZATOR = "utilizator";
    const CHEIE_DATE = "proiect_tudoroiu-carmen-mihaela";

    const inputNume = document.getElementById("nume-utilizator");
    const inputParola = document.getElementById("parola-utilizator");
    const mesajAutentificare = document.getElementById("mesaj-autentificare");
    const btnInregistrare = document.getElementById("btn-inregistrare");

    const formCarte = document.getElementById("form-carte");
    const inputTitlu = document.getElementById("titlu");
    const inputAutor = document.getElementById("autor");
    const inputEditura = document.getElementById("editura");
    const inputPret = document.getElementById("pret");
    const btnSalveaza = document.getElementById("btn-salveaza");
    const btnGoleste = document.getElementById("btn-goleste");
    const btnReincarca = document.getElementById("btn-reincarca");
    const mesajFormular = document.getElementById("mesaj-formular");
    const mesajDate = document.getElementById("mesaj-date");

    let carti = [];
    let idInModificare = null;

    function afiseazaMesaj(element, text, tip) {
        element.textContent = text;
        element.className = "mesaj " + tip;
    }

    function stergeMesaj(element) {
        element.textContent = "";
        element.className = "mesaj";
    }

    btnInregistrare.addEventListener("click", function () {
        const nume = inputNume.value.trim();
        const parola = inputParola.value.trim();

        if (nume === "" || parola === "") {
            afiseazaMesaj(mesajAutentificare, "Ne pare rău, numele și parola nu pot fi goale.", "eroare");
            return;
        }

        localStorage.setItem(CHEIE_UTILIZATOR, JSON.stringify({ nume: nume, parola: parola }));
        afiseazaMesaj(mesajAutentificare, "Utilizatorul " + nume + " a fost înregistrat. Apasă pe „Autentificare”.", "succes");
    });

    formAutentificare.addEventListener("submit", function (eveniment) {
        eveniment.preventDefault();

        const nume = inputNume.value.trim();
        const parola = inputParola.value.trim();
        const utilizatorSalvat = localStorage.getItem(CHEIE_UTILIZATOR);

        if (utilizatorSalvat === null) {
            afiseazaMesaj(mesajAutentificare, "Ne pare rău, nu există niciun utilizator înregistrat.", "eroare");
            return;
        }

        const utilizator = JSON.parse(utilizatorSalvat);

        if (nume === utilizator.nume && parola === utilizator.parola) {
            afiseazaMesaj(mesajAutentificare, "Bun venit, " + utilizator.nume + "!", "succes");
            panouGestiune.hidden = false;
        } else {
            afiseazaMesaj(mesajAutentificare, "Ne pare rău, numele sau parola nu sunt corecte.", "eroare");
            panouGestiune.hidden = true;
        }
    });

    function salveazaDate() {
        localStorage.setItem(CHEIE_DATE, JSON.stringify(carti));
    }

    function incarcaDePeServer(arataMesaj) {
        fetch("date/date.json")
            .then(function (raspuns) {
                if (!raspuns.ok) {
                    throw new Error("Eroare la încărcarea fișierului");
                }
                return raspuns.json();
            })
            .then(function (date) {
                carti = date;
                salveazaDate();
                deseneazaTabel();
                if (arataMesaj) {
                    afiseazaMesaj(mesajDate, "Datele au fost reîncărcate de pe server.", "succes");
                }
            })
            .catch(function () {
                afiseazaMesaj(mesajDate, "Nu s-au putut încărca datele de pe server.", "eroare");
            });
    }

    function creeazaCelula(text) {
        const celula = document.createElement("td");
        celula.textContent = text;
        return celula;
    }

    function deseneazaTabel() {
        const tbody = document.querySelector("#tabel-carti tbody");
        tbody.innerHTML = "";

        carti.forEach(function (carte) {
            const rand = document.createElement("tr");
            rand.appendChild(creeazaCelula(carte.titlu));
            rand.appendChild(creeazaCelula(carte.autor));
            rand.appendChild(creeazaCelula(carte.editura));
            rand.appendChild(creeazaCelula(Number(carte.pret).toFixed(2)));

            const celulaActiuni = document.createElement("td");

            const btnModifica = document.createElement("button");
            btnModifica.type = "button";
            btnModifica.className = "buton-js buton-mic";
            btnModifica.textContent = "Modifică";
            btnModifica.addEventListener("click", function () {
                pregatesteModificare(carte.id);
            });
            celulaActiuni.appendChild(btnModifica);

            const btnSterge = document.createElement("button");
            btnSterge.type = "button";
            btnSterge.className = "buton-js buton-mic";
            btnSterge.textContent = "Șterge";
            btnSterge.addEventListener("click", function () {
                stergeCarte(carte.id);
            });
            celulaActiuni.appendChild(btnSterge);

            rand.appendChild(celulaActiuni);
            tbody.appendChild(rand);
        });
    }

    function reseteazaFormular() {
        formCarte.reset();
        idInModificare = null;
        btnSalveaza.textContent = "Adaugă";
    }

    function pregatesteModificare(id) {
        const carte = carti.find(function (element) {
            return element.id === id;
        });

        if (!carte) {
            return;
        }

        idInModificare = carte.id;
        inputTitlu.value = carte.titlu;
        inputAutor.value = carte.autor;
        inputEditura.value = carte.editura;
        inputPret.value = carte.pret;
        btnSalveaza.textContent = "Salvează modificarea";
        afiseazaMesaj(mesajFormular, "Modifică datele cărții și apasă pe „Salvează modificarea”.", "info");
        inputTitlu.focus();
    }

    function stergeCarte(id) {
        const carte = carti.find(function (element) {
            return element.id === id;
        });

        if (!carte) {
            return;
        }

        if (!confirm("Sigur ștergi cartea „" + carte.titlu + "” din colecție?")) {
            return;
        }

        carti = carti.filter(function (element) {
            return element.id !== id;
        });

        if (idInModificare === id) {
            reseteazaFormular();
        }

        salveazaDate();
        deseneazaTabel();
        afiseazaMesaj(mesajFormular, "Cartea a fost ștearsă din colecție.", "succes");
    }

    formCarte.addEventListener("submit", function (eveniment) {
        eveniment.preventDefault();

        const titlu = inputTitlu.value.trim();
        const autor = inputAutor.value.trim();
        const editura = inputEditura.value.trim();
        const pretText = inputPret.value.trim();

        const erori = [];

        if (titlu === "") {
            erori.push("Titlul nu poate fi gol sau format doar din spații.");
        }
        if (autor === "") {
            erori.push("Autorul nu poate fi gol sau format doar din spații.");
        }
        if (editura === "") {
            erori.push("Editura nu poate fi goală sau formată doar din spații.");
        }

        const pretCorect = /^\d+([.,]\d{1,2})?$/.test(pretText) && Number(pretText.replace(",", ".")) > 0;
        if (!pretCorect) {
            erori.push("Prețul trebuie să fie un număr mai mare decât 0, cu cel mult 2 zecimale.");
        }

        if (erori.length > 0) {
            afiseazaMesaj(mesajFormular, erori.join(" "), "eroare");
            return;
        }

        const pret = Number(pretText.replace(",", "."));

        if (idInModificare === null) {
            let idNou = 1;
            carti.forEach(function (carte) {
                if (carte.id >= idNou) {
                    idNou = carte.id + 1;
                }
            });
            carti.push({ id: idNou, titlu: titlu, autor: autor, editura: editura, pret: pret });
            afiseazaMesaj(mesajFormular, "Cartea a fost adăugată în colecție.", "succes");
        } else {
            carti.forEach(function (carte) {
                if (carte.id === idInModificare) {
                    carte.titlu = titlu;
                    carte.autor = autor;
                    carte.editura = editura;
                    carte.pret = pret;
                }
            });
            afiseazaMesaj(mesajFormular, "Cartea a fost modificată.", "succes");
        }

        salveazaDate();
        deseneazaTabel();
        reseteazaFormular();
    });

    btnGoleste.addEventListener("click", function () {
        reseteazaFormular();
        stergeMesaj(mesajFormular);
    });

    btnReincarca.addEventListener("click", function () {
        reseteazaFormular();
        stergeMesaj(mesajFormular);
        incarcaDePeServer(true);
    });

    const dateSalvate = localStorage.getItem(CHEIE_DATE);
    if (dateSalvate !== null) {
        try {
            carti = JSON.parse(dateSalvate);
            deseneazaTabel();
        } catch (eroare) {
            incarcaDePeServer(false);
        }
    } else {
        incarcaDePeServer(false);
    }
}
