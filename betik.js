let kavramlar = [];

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

        kartlariCiz(kavramlar);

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

kavramlariYukle();