
// ======================================
// 1. TË DHËNAT FILLESTARE
// ======================================

const pikat = [
    {
        id: 1,
        emri: "Pika Qendrore",
        lokacioni: "Prishtinë",
        orari: "08:00 - 18:00"
    },
    {
        id: 2,
        emri: "Pika e Gjelbër",
        lokacioni: "Prishtinë",
        orari: "09:00 - 17:00"
    },
    {
        id: 3,
        emri: "Pika e Riciklimit",
        lokacioni: "Fushë Kosovë",
        orari: "08:00 - 16:00"
    }
];

const materialet = [
    { id: 1, emri: "Plastikë", ikona: "🧴" },
    { id: 2, emri: "Letër", ikona: "📄" },
    { id: 3, emri: "Qelq", ikona: "🍾" },
    { id: 4, emri: "Metal", ikona: "🥫" }
];

// ======================================
// 2. MARRJA E TË DHËNAVE NGA LOCALSTORAGE
// ======================================

let dorezimet = JSON.parse(localStorage.getItem("dorezimet")) || [];

const forma = document.getElementById("forma-dorezimit");

const listaPikave = document.getElementById("lista-pikave");
const listaMaterialeve = document.getElementById("lista-materialeve");
const listaDorezimeve = document.getElementById("lista-dorezimeve");

// ======================================
// 3. SHFAQJA E PIKAVE
// ======================================

function shfaqPikat() {
    listaPikave.replaceChildren();

    pikat.forEach(pika => {
        const karta = document.createElement("div");
        karta.className = "card";

        const titulli = document.createElement("h3");
        titulli.textContent = pika.emri;

        const lokacioni = document.createElement("p");
        lokacioni.textContent = "📍 " + pika.lokacioni;

        const orari = document.createElement("p");
        orari.textContent = "🕒 " + pika.orari;

        karta.append(titulli, lokacioni, orari);
        listaPikave.appendChild(karta);
    });
}

// ======================================
// 4. SHFAQJA E MATERIALEVE
// ======================================

function shfaqMaterialet() {
    listaMaterialeve.replaceChildren();

    materialet.forEach(materiali => {
        const karta = document.createElement("div");
        karta.className = "card";

        const titulli = document.createElement("h3");
        titulli.textContent = materiali.ikona + " " + materiali.emri;

        const pershkrimi = document.createElement("p");
        pershkrimi.textContent = "Material i pranueshëm për riciklim.";

        karta.append(titulli, pershkrimi);
        listaMaterialeve.appendChild(karta);
    });
}

// ======================================
// 5. MBUSHJA E LISTAVE NË FORMULAR
// ======================================

function mbushFormularin() {
    const zgjedhPiken = document.getElementById("pika");
    const zgjedhMaterialin = document.getElementById("materiali");

    pikat.forEach(pika => {
        const opsioni = document.createElement("option");
        opsioni.value = pika.id;
        opsioni.textContent = pika.emri;
        zgjedhPiken.appendChild(opsioni);
    });

    materialet.forEach(materiali => {
        const opsioni = document.createElement("option");
        opsioni.value = materiali.id;
        opsioni.textContent = materiali.emri;
        zgjedhMaterialin.appendChild(opsioni);
    });
}

// ======================================
// 6. RUAJTJA E TË DHËNAVE
// ======================================

function ruajDorezimet() {
    localStorage.setItem("dorezimet", JSON.stringify(dorezimet));
}

// ======================================
// 7. REGJISTRIMI I DORËZIMEVE
// ======================================

forma.addEventListener("submit", function(event) {
    event.preventDefault();

    const emri = document.getElementById("emri").value.trim();
    const pikaId = Number(document.getElementById("pika").value);
    const materialiId = Number(document.getElementById("materiali").value);
    const sasia = Number(document.getElementById("sasia").value);

    if (!emri || !pikaId || !materialiId || !Number.isFinite(sasia) || sasia <= 0) {
        alert("Ju lutem plotësoni të gjitha fushat saktë!");
        return;
    }

    const pika = pikat.find(p => p.id === pikaId);
    const materiali = materialet.find(m => m.id === materialiId);

    if (!pika || !materiali) {
        alert("Pika ose materiali nuk është valid!");
        return;
    }

    const dorezimiRi = {
        id: Date.now(),
        emri: emri,
        pika: pika.emri,
        materiali: materiali.emri,
        sasia: sasia,
        data: new Date().toLocaleDateString("sq-AL")
    };

    dorezimet.push(dorezimiRi);

    ruajDorezimet();
    shfaqDorezimet();
    shfaqStatistikat();

    forma.reset();

    alert("Dorëzimi u regjistrua me sukses!");
});

// ======================================
// 8. SHFAQJA E DORËZIMEVE
// ======================================


function shfaqDorezimet(lista = dorezimet) {
    listaDorezimeve.replaceChildren();

    if (lista.length === 0) {
        const mesazhi = document.createElement("p");
        mesazhi.textContent = "Nuk u gjet asnjë dorëzim.";
        listaDorezimeve.appendChild(mesazhi);
        return;
    }

    lista.forEach(dorezimi => {
        const karta = document.createElement("div");
        karta.className = "card";

        const titulli = document.createElement("h3");
        titulli.textContent = dorezimi.emri;

        const detajet = document.createElement("p");
        detajet.textContent =
            dorezimi.materiali + " | " +
            dorezimi.sasia + " kg | " +
            dorezimi.pika;

        const data = document.createElement("p");
        data.textContent = "Data: " + dorezimi.data;

        
const butoniNdrysho = document.createElement("button");
butoniNdrysho.type = "button";
butoniNdrysho.textContent = "Ndrysho";

butoniNdrysho.addEventListener("click", function() {
    ndryshoDorezimin(dorezimi.id);
});

const butoniFshij = document.createElement("button");
butoniFshij.type = "button";
butoniFshij.textContent = "Fshij";

butoniFshij.addEventListener("click", function() {
    fshijDorezimin(dorezimi.id);
});


        karta.append(titulli, detajet, data, butoniNdrysho, butoniFshij);
        listaDorezimeve.appendChild(karta);
    });
}


// ======================================
// 9. FSHIRJA E DORËZIMEVE
// ======================================

function fshijDorezimin(id) {
    const konfirmimi = confirm("A dëshironi ta fshini këtë dorëzim?");

    if (!konfirmimi) {
        return;
    }

    dorezimet = dorezimet.filter(d => d.id !== id);

    ruajDorezimet();
    shfaqDorezimet();
    shfaqStatistikat();
}

// ======================================
// 10. STATISTIKAT
// ======================================

function shfaqStatistikat() {
    const numriPikave = document.getElementById("numri-pikave");
    const numriMaterialeve = document.getElementById("numri-materialeve");
    const totaliKg = document.getElementById("totali-kg");

    const totali = dorezimet.reduce((shuma, d) => shuma + d.sasia, 0);

    numriPikave.textContent = pikat.length;
    numriMaterialeve.textContent = materialet.length;
    totaliKg.textContent = totali.toFixed(1) + " kg";
}


const fushaKerko = document.getElementById("kerko-dorezim");
const filtroMaterialin = document.getElementById("filtro-materialin");

function filtroDorezimet() {
    const kerkimi = fushaKerko.value.toLowerCase().trim();
    const materialiZgjedhur = filtroMaterialin.value;

    const rezultatet = dorezimet.filter(dorezimi => {
        const perputhjaEmrit =
            dorezimi.emri.toLowerCase().includes(kerkimi);

        const perputhjaMaterialit =
            materialiZgjedhur === "" ||
            dorezimi.materiali === materialiZgjedhur;

        return perputhjaEmrit && perputhjaMaterialit;
    });

    shfaqDorezimet(rezultatet);
}

fushaKerko.addEventListener("input", filtroDorezimet);
filtroMaterialin.addEventListener("change", filtroDorezimet);


function ndryshoDorezimin(id) {
    const dorezimi = dorezimet.find(d => d.id === id);

    if (!dorezimi) {
        return;
    }

    const emriRi = prompt("Shkruaj emrin e ri:", dorezimi.emri);

    if (emriRi === null || emriRi.trim() === "") {
        return;
    }

    const sasiaRe = prompt("Shkruaj sasinë e re në kg:", dorezimi.sasia);

    if (sasiaRe === null) {
        return;
    }

    const sasia = Number(sasiaRe);

    if (!Number.isFinite(sasia) || sasia <= 0) {
        alert("Sasia duhet të jetë numër më i madh se zero!");
        return;
    }

    dorezimi.emri = emriRi.trim();
    dorezimi.sasia = sasia;

    ruajDorezimet();
    filtroDorezimet();
    shfaqStatistikat();

    alert("Dorëzimi u ndryshua me sukses!");
}


// ======================================
// 11. NISJA E APLIKACIONIT
// ======================================

function inicializoAplikacionin() {
    shfaqPikat();
    shfaqMaterialet();
    mbushFormularin();
    shfaqDorezimet();
    shfaqStatistikat();
}

inicializoAplikacionin();
