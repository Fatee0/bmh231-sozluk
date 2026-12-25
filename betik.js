let kavramlar = [];
let seciliHafta = "tumu";
let veriYuklendi = false;

const arama = document.getElementById("arama");
const haftaDugmeleri = document.querySelectorAll(".haftalar button");


const kartlar = document.getElementById("kartlar");
const durum = document.getElementById("durum");

async function kavramlariYukle() {
    durum.textContent = "Kavramlar yükleniyor...";

    try {
        const yanit = await fetch("kavramlar.json");

        if (!yanit.ok) {
            throw new Error("HTTP " + yanit.status);
        }

        kavramlar = await yanit.json();
veriYuklendi = true;
filtrele();

    } catch (hata) {
        durum.textContent = "Kavramlar yüklenemedi. Lütfen tekrar deneyiniz.";
        console.error(hata);
    }
}

function kartlariCiz(liste) {
    kartlar.textContent = "";

    if (liste.length === 0) {
        durum.textContent = "Aramanıza uygun kavram yok.";
        return;
    }

    durum.textContent = liste.length + " kavram gösteriliyor";

    liste.forEach(function (kavram) {
        const kart = document.createElement("article");
        kart.className = "kart";

        const baslik = document.createElement("h2");
        baslik.textContent = kavram.terim;

        const ingilizce = document.createElement("span");
        ingilizce.className = "ingilizce";
        ingilizce.textContent = kavram.ingilizce;

        baslik.appendChild(ingilizce);

        const hafta = document.createElement("p");
        hafta.className = "etiket";
        hafta.textContent = "Hafta " + kavram.hafta;

        const tanim = document.createElement("p");
        tanim.textContent = kavram.tanim;

        const ornek = document.createElement("p");
        ornek.className = "ornek";

        const ornekBaslik = document.createElement("strong");
        ornekBaslik.textContent = "Örnek: ";

        const ornekMetni = document.createElement("span");
        ornekMetni.textContent = kavram.ornek;

        ornek.appendChild(ornekBaslik);
        ornek.appendChild(ornekMetni);

        kart.appendChild(baslik);
        kart.appendChild(hafta);
        kart.appendChild(tanim);
        kart.appendChild(ornek);

        kartlar.appendChild(kart);
    });
}

function filtrele() {
    if (!veriYuklendi) {
        return;
    }

    const aranan = arama.value.trim().toLocaleLowerCase("tr");

    const sonuclar = kavramlar.filter(function (kavram) {
        const terim = kavram.terim.toLocaleLowerCase("tr");
        const tanim = kavram.tanim.toLocaleLowerCase("tr");

        const aramaUyuyor =
            terim.includes(aranan) || tanim.includes(aranan);

        const haftaUyuyor =
            seciliHafta === "tumu" ||
            kavram.hafta === Number(seciliHafta);

        return aramaUyuyor && haftaUyuyor;
    });

    kartlariCiz(sonuclar);
}

arama.addEventListener("input", filtrele);

haftaDugmeleri.forEach(function (dugme) {
    dugme.addEventListener("click", function () {
        seciliHafta = dugme.dataset.hafta;

        haftaDugmeleri.forEach(function (d) {
            d.classList.remove("secili");
            d.setAttribute("aria-pressed", "false");
        });

        dugme.classList.add("secili");
        dugme.setAttribute("aria-pressed", "true");

        filtrele();
    });
});

const temaDugmesi = document.getElementById("tema");

temaDugmesi.addEventListener("click", function () {
    const koyuMod = document.body.classList.toggle("koyu-mod");

    if (koyuMod) {
        temaDugmesi.textContent = "Açık Mod";
    } else {
        temaDugmesi.textContent = "Koyu Mod";
    }

    temaDugmesi.setAttribute("aria-pressed", koyuMod);
});

kavramlariYukle();