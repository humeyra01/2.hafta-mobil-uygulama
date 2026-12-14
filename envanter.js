// Adım 1 — Envanter verisini tanımla
const envanter = [
    { ad: "Kılıç", kategori: "Silah", fiyat: 120, stok: 5 },
    { ad: "Kalkan", kategori: "Zırh", fiyat: 90, stok: 2 },
    { ad: "İksir", kategori: "Sarf", fiyat: 25, stok: 15 },
    { ad: "Yay", kategori: "Silah", fiyat: 150, stok: 0 },
    { ad: "Miğfer", kategori: "Zırh", fiyat: 75, stok: 4 },
];
// Adım 2 — Stokta olan ve fiyatı 100+ olan ürünleri filtrele
const stoktaOlanlar = envanter.filter(item => item.stok > 0);
const pahaliUrunler = envanter.filter(item => item.fiyat >= 100);

console.log("Stokta olanlar:", stoktaOlanlar);
console.log("100 ve üzeri fiyatlı ürünler:", pahaliUrunler);
// Adım 3 — Toplam stok ve toplam envanter değeri
const toplamStok = envanter.reduce((toplam, item) => toplam + item.stok, 0);
const toplamDeger = envanter.reduce((toplam, item) => toplam + item.fiyat * item.stok, 0);

console.log(`Toplam Stok: ${toplamStok} adet`);
console.log(`Toplam Envanter Değeri: ${toplamDeger} altın`);
// Adım 4 — Fiyatına göre büyükten küçüğe sırala ve özet satırları üret
const pahaliSirali = [...envanter].sort((a, b) => b.fiyat - a.fiyat);
const urunOzetleri = pahaliSirali.map(u => `${u.ad} (${u.kategori}) - ${u.fiyat} altın [Stok: ${u.stok}]`);

console.log("En pahalı ürün:", pahaliSirali[0].ad);
urunOzetleri.forEach(satir => console.log(satir));
