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
