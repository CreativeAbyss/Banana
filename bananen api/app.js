const API_URL = "https://api.ivmdemo.nl/banaan.php";
const geheimValue = "G3h3im"; // vereist
const apiKeyValue = "MaarJaIkHebWelBananenVandaag123";

let alleBananen = [];
let huidigePagina = 0;
const PER_PAGINA = 10;

// 📌 LAAD BANANEN
async function laadBananen() {
    const res = await fetch(API_URL);
    alleBananen = await res.json();
    huidigePagina = 0;
    toonLijst();
}

async function formEmpty() {
     // Inputvelden leegmaken
     document.getElementById("new-banaam").value = "";
     document.getElementById("new-hangwagen").value = "";
}

// 📌 TOON LIST (10 per pagina)
function toonLijst() {
    const container = document.getElementById("lijst");
    container.innerHTML = "";

    const start = huidigePagina * PER_PAGINA;
    const paginated = alleBananen.slice(start, start + PER_PAGINA);

    paginated.forEach(item => {
        const div = document.createElement("div");
        div.className = "banaan-item";
        div.innerHTML = `
            <div class="banaan-item-row">
                <div class="banaan-info">
                    <strong>ID:</strong> ${item.id} <br>
                    <strong>Banaam:</strong> 
                        <span id="naam-${item.id}">${item.banaam}</span><br>
                    <strong>Hangwagen:</strong> 
                        <span id="hang-${item.id}">${item.banaanhangwagen}</span>
                </div>
                <div class="banaan-buttons">
                    <button onclick="showWijzigForm(${item.id})">Wijzig</button>
                    <button onclick="deleteBanaan(${item.id})">Delete</button>
                </div>
            </div>
            <div id="wijzig-form-${item.id}"></div>
        `;
        container.appendChild(div);
    });

    // Bladerknoppen
    const totalPaginas = Math.ceil(alleBananen.length / PER_PAGINA) || 1;
    const paginatieEl = document.getElementById("paginatie");
    paginatieEl.innerHTML = `
        <button onclick="gaNaarPagina(${huidigePagina - 1})" ${huidigePagina === 0 ? "disabled" : ""}>← Vorige</button>
        <span class="paginatie-info">Pagina ${huidigePagina + 1} van ${totalPaginas}</span>
        <button onclick="gaNaarPagina(${huidigePagina + 1})" ${huidigePagina >= totalPaginas - 1 ? "disabled" : ""}>Volgende →</button>
    `;
}

function gaNaarPagina(pagina) {
    const totalPaginas = Math.ceil(alleBananen.length / PER_PAGINA) || 1;
    if (pagina < 0 || pagina >= totalPaginas) return;
    huidigePagina = pagina;
    toonLijst();
}

// 📌 NIEUWE BANANA TOEVOEGEN
async function addBanaan() {
    const banaam = document.getElementById("new-banaam").value;
    const hang = document.getElementById("new-hangwagen").value;

    const body = {
        banaam: banaam,
        banaanhangwagen: hang,
        geheim: geheimValue
    };

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Basic " + btoa("bananenverzamelaar1:DeBananenFair69%")
        },
        body: JSON.stringify(body)
    });

    laadBananen();
    formEmpty();
   
}

// 📌 DELETE
async function deleteBanaan(id) {
    await fetch(API_URL, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "X-API-KEY": apiKeyValue
        },
        body: JSON.stringify({ id: id, geheim: geheimValue })
    });
    laadBananen();
}

// 📌 TOON WIJZIG-FORM
function showWijzigForm(id) {
    const formDiv = document.getElementById(`wijzig-form-${id}`);
    formDiv.innerHTML = `
        <input id="wn-${id}" value="${document.getElementById("naam-"+id).textContent}">
        <input id="wh-${id}" value="${document.getElementById("hang-"+id).textContent}">
        <button onclick="wijzigBanaan(${id})">Submit wijziging</button>
    `;
}

// 📌 WIJZIGEN
async function wijzigBanaan(id) {
    const nieuweNaam = document.getElementById("wn-"+id).value;
    const nieuweHang = document.getElementById("wh-"+id).value;

    const body = {
        id: id,
        banaam: nieuweNaam,
        banaanhangwagen: nieuweHang,
        geheim: geheimValue
    };

    await fetch(API_URL, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    });

    laadBananen();
}

async function pisangAmbon() {
    for (let i = 0; i < 50; i++) {
        const body = {
            banaam: "Limited Edition Pisang Ambon-banaan",
            banaanhangwagen: `Verzamelaarsnummer ${i + 1}`,
            geheim: geheimValue
        };

        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Basic " + btoa("bananenverzamelaar1:DeBananenFair69%")
            },
            body: JSON.stringify(body)
        });
    }
    laadBananen();
}

// ✨ Start
// laadBananen();
