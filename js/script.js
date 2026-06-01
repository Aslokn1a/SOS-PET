/* ====================
   LEAFLET
==================== */

const map = L.map('map').setView(
    [-26.3044, -48.8487],
    12
);

L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution:
        '&copy; OpenStreetMap'
    }
).addTo(map);

/* Hospitais */

L.marker([-26.295, -48.846])
.addTo(map)
.bindPopup("Hospital Veterinário");

/* Doações */

L.marker([-26.315, -48.87])
.addTo(map)
.bindPopup("Ponto de Doação");

/* Evento */

L.marker([-26.284, -48.83])
.addTo(map)
.bindPopup("Evento de Adoção");


/* ====================
   DICAS
==================== */

const tips = {

    dog: [

        {
            title:
            "Passeio Diário",

            text:
            "Leve seu cachorro para passear diariamente."
        },

        {
            title:
            "Vacinação",

            text:
            "Mantenha a carteira de vacinação atualizada."
        }

    ],

    cat: [

        {
            title:
            "Caixa de Areia",

            text:
            "Mantenha a caixa sempre limpa."
        },

        {
            title:
            "Arranhador",

            text:
            "Disponibilize arranhadores adequados."
        }

    ]

};

let current = 0;

function renderTip() {

    const pet =
        document
        .getElementById("petFilter")
        .value;

    const tip =
        tips[pet][current];

    document
        .getElementById("tipTitle")
        .innerText =
        tip.title;

    document
        .getElementById("tipText")
        .innerText =
        tip.text;
}

function nextTip() {

    const pet =
        document
        .getElementById("petFilter")
        .value;

    current++;

    if (
        current >= tips[pet].length
    ) {
        current = 0;
    }

    renderTip();
}

function previousTip() {

    const pet =
        document
        .getElementById("petFilter")
        .value;

    current--;

    if (current < 0) {

        current =
        tips[pet].length - 1;
    }

    renderTip();
}


document
.getElementById("petFilter")
.addEventListener(
    "change",
    () => {

        current = 0;
        renderTip();
    }
);

renderTip();