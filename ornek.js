const oyuncular = [
    { isim: "Ayşe", puan: 40 },
    { isim: "Veli", puan: 15 },
    { isim: "Zeynep", puan: 70 },
    { isim: "Mehmet", puan: 55 },
];
const satirlar = oyuncular.map(o => `${o.isim}: ${o.puan} puan`);
console.log(satirlar);
oyuncular.forEach(o => console.log(`${o.isim} -> ${o.puan}`));
let enYuksek = oyuncular[0];
oyuncular.forEach(o => {
    if (o.puan > enYuksek.puan) {
        enYuksek = o;
    }
});
console.log(`Lider: ${enYuksek.isim} (${enYuksek.puan})`);
const sirali = [...oyuncular].sort((a, b) => b.puan - a.puan);
sirali.slice(0, 3).forEach((o, i) => console.log(`${i + 1}. ${o.isim}`));
