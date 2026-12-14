let stil = localStorage.getItem("stilProiect");
if (stil == null) {
    stil = "stil1";
}
document.getElementById("stil").href = "css/" + stil + ".css";

function schimbaStil() {
    if (stil == "stil1") {
        stil = "stil2";
    } else {
        stil = "stil1";
    }
    document.getElementById("stil").href = "css/" + stil + ".css";
    localStorage.setItem("stilProiect", stil);
}

let fundalSchimbat = false;

function schimbaFundal() {
    if (fundalSchimbat == false) {
        document.getElementById("main").style.backgroundColor = "white";
        fundalSchimbat = true;
    } else {
        document.getElementById("main").style.backgroundColor = "";
        fundalSchimbat = false;
    }
}