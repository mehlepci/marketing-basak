# basakmehlepci — kişisel portfolyo sitesi

Tek sayfalık statik site. Çerçeve yok, derleme adımı yok, bağımlılık yok —
tarayıcıda `index.html` açılır ve çalışır.

```
site/
  index.html     tüm içerik (EN + TR birlikte)
  style.css      tasarım
  app.js         dil değiştirici + dizin navigasyonu
  img/           77 görsel (webp)
  .nojekyll      GitHub Pages'in dosyaları işlemeden sunması için
```

---

## Yayına alma — GitHub Pages

> **Önce:** git kimliğinin **kişisel** hesap olduğundan emin ol.
> İş e-posta adresin bu depoya hiç girmemeli — depo herkese açık olacak.

```bash
cd "C:/Users/bmehlepci/Desktop/Portfolyo/site"

git init -b main
git config user.name  "Basak Mehlepci"
git config user.email "marketing.basak@gmail.com"   # kişisel adres

git add .
git commit -m "Portfolyo sitesi"
git remote add origin https://github.com/mehlepci/basakmehlepci.git
git push -u origin main
```

Sonra GitHub'da: **Settings → Pages → Source: Deploy from a branch →
Branch: `main` / `(root)` → Save.**

Birkaç dakika içinde `https://mehlepci.github.io/basakmehlepci/` yayında olur.

### Kendi alan adın

1. Alan adını al (`basakmehlepci.com` — yıllık ~12 $).
2. Alan adı sağlayıcısında DNS kayıtları:

   | Tip | Ad | Değer |
   |---|---|---|
   | A | @ | `185.199.108.153` |
   | A | @ | `185.199.109.153` |
   | A | @ | `185.199.110.153` |
   | A | @ | `185.199.111.153` |
   | CNAME | www | `mehlepci.github.io` |

3. GitHub → **Settings → Pages → Custom domain** kutusuna alan adını yaz, kaydet.
4. **Enforce HTTPS** kutusunu işaretle (sertifika birkaç dakikada hazır olur).

GitHub bu adımda depoya otomatik bir `CNAME` dosyası ekler; sen elle oluşturma.

---

## İçeriği güncelleme

Her şey `index.html` içinde, düz HTML. Metinler iki dilde yan yana duruyor:

```html
<span data-lang="en">Delivered</span><span data-lang="tr">Teslim edildi</span>
```

İkisini birden güncelle, yoksa bir dilde eski metin kalır.

**Yeni iş eklemek:** mevcut bir `<section class="work wrap">` bloğunu kopyala,
`id` ve `style="--client:#RRGGBB"` değerlerini değiştir. Bu renk o bölümün
başlığında, noktasında ve bağlantı vurgularında kullanılır — **küçük metinde
okunabilir olması için zemine karşı en az 4.5:1 kontrast** seçmen gerekir
(markanın saf rengi çoğu zaman fazla açık kalır; koyulaştırılmış bir varyant kullan).

Sol üstteki `img/` klasörüne yeni görsel eklerken webp tercih et; mevcut
görseller 1000–2200 px genişlikte, kalite 86.

---

## İş dizini

Sayfanın üstü bir dizin: yıl, ad, disiplin. Bir satıra tıklayınca **aşağıdaki
panel o işe geçer** — aynı anda yalnızca bir iş görünür. Beş işi alt alta
dizmek sayfayı 13 ekran yapıyordu; böyle ~5 ekran.

- Geniş ekranda satırın üzerine gelince sağdaki önizleme kutusu o işe geçiş
  yapar. Liste üzerindeyken seçilmeyen satırlar soluklaşır.
- Görsel bir kabuk değil, gerçek `role="tablist"`: ok tuşları, Home/End çalışır,
  ekran okuyucu normal bir sekme arayüzü görür.
- Açılışta adres çubuğuna `#` **eklenmez** (eklenirse tarayıcı o panele atlar ve
  başlık bloğu atlanmış olur). Adres yalnızca bir iş seçilince güncellenir.
- `basakmehlepci.com/#slopi` gibi doğrudan bağlantılar çalışır.

**Yeni iş eklerken:** üreteçteki `WORKS` listesine bir satır ekle
(id, yıl, ad, disiplin EN, disiplin TR, renk, önizleme görseli) ve aynı `id` ile
bir `<section class="panel">` yaz. Renk küçük metinde de kullanıldığı için
zemine karşı **en az 4.5:1 kontrast** olmalı — markanın saf rengi çoğu zaman
fazla açık kalır, koyulaştırılmış bir varyant seç.

---

## Gönderi bağlantıları

EESTEC kareleri (12'li mozaik, 8 etkinlik gönderisi, 4 ortaklık gönderisi ve
reel) doğrudan Instagram gönderilerine bağlı — tıklanınca açılır.

Fizyoetik carousel'leri **henüz bağlı değil**, çünkü yayına giren gönderilerin
adresleri elimde yok. Üreteçteki `POST_URL` sözlüğüne
`"g2": "https://www.instagram.com/p/XXXX/"` satırını ekleyip yeniden üret —
o carousel'in bütün slaytları tıklanabilir olur.

---

## Dikkat edilecek iki nokta

**`.wrap` yatay dolguyu tek başına yönetir.** Bölüm sınıfları (`.work`,
`.about`, `.contact`) yalnızca `padding-block` kullanır. Bunlara `padding`
kısayolunu yazarsan `.wrap`'in yatay dolgusunu ezer ve içerik ekranın kenarına
yapışır — bir kez oldu, geniş ekranda ortalama payı sayesinde fark edilmiyordu.

**Carousel görsellerinde `height:auto` kalmalı.** `<img>` üzerindeki
`width`/`height` nitelikleri (yerleşim kaymasını önlemek için duruyor) CSS'teki
`aspect-ratio`'yu ezer; `height:auto` olmazsa slaytlar aşırı uzar.
