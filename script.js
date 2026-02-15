const tlo = document.querySelector(".tlo");

function tlorand() {
    const hue = Math.floor(Math.random() * 360);

    const kolor1 = `hsl(${hue}, 60%, 70%)`;
    const kolor2 = `hsl(${hue + 20}, 60%, 80%)`;

    tlo.style.background = `repeating-linear-gradient(45deg,${kolor1},${kolor1} 20px,${kolor2} 20px,${kolor2} 40px)`;
}

tlorand();

function logowanie() {
    const login = document.getElementById("logow").value;

    if (login === "") {
        document.getElementById("witacos").innerText = "Podaj nickname!";
    } else {
        document.getElementById("logoo").style.display = "none";
        document.getElementById("witacos").innerText = "Witaj " + login + "!";
    }
}

const grycos = [
    ["Slender: The Eight Pages", "Gra survival horror z perspektywy pierwszej osoby z roku 2013."],
    ["Slender: The Arrival", "Slender: The Eight Pages ale z fabułą."],
    ["Five Nights At Freddy's", "Spróbuj przetrwać noc w biurze z strasznymi robotami."],
    ["Outlast", "Piekło to eksperyment, którego nie da się przeżyć."],
    ["Amnesia: The Dark Descent", "Ostatnie pozostałe wspomnienia znikają w ciemności."],
];

function pokazgry(gryzlisty) {
    const kontener = document.getElementById("grybombo");
    kontener.innerHTML = "";

    gryzlisty.forEach(gra => {
        kontener.innerHTML += `<div class="karta"> <h4 style="margin:0; color:#333;">${gra[0]}</h4> <p style="font-size: 0.9em; color:#666;">${gra[1]}</p> </div>`;
    });
}

pokazgry(grycos);

function filtruj() {
    const naz = document.getElementById("szukajgry").value.toLowerCase();
    const pokaz = grycos.filter(gra => gra[0].toLowerCase().includes(naz));
    pokazgry(pokaz);
}
