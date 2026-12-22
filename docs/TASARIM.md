# Tasarım dili: AQUA Residence

Bu belge sitenin görünümü için tek doğruluk kaynağıdır. Değerler `src/app/globals.css` içindeki `@theme` bloğunda ve `src/components/facade/` altında karşılığını bulur. Yeni bir renk, yazı tipi ya da bileşen önce buraya, sonra koda girer.

## 1. Yön ve gerekçe

**Sahne:** Göl kıyısında akşamüstü. Gökyüzü pembeye dönmüş, evlerin ışıkları tek tek yanıyor.

**Tek vurgu:** Işığı yanan pencere. Kayısı rengi yalnız "burada bir ev var, alınabilir" der. Ana sayfadaki altı ev gerçek kat sayılarıyla çizilir ve yanan her pencere listedeki bir dairedir. Süs değil, veridir.

**Kim, nerede:** Akşam koltukta telefonla daire bakan bir çift; ertesi gün masaüstünde fiyat ve metrekare karşılaştıran aynı çift. İlki için resim ve sıcaklık, ikincisi için okunaklı tablo gerekir.

**Neye benzemeyecek:**

| Tür | Almadığımız alışkanlık |
|---|---|
| Müteahhit tanıtım siteleri | Tam ekran drone videosu, ince büyük harfli başlıklar, dev rakam şeridi |
| İlan portalları (Rightmove, Zoopla) | Birbirinin eşi kart ızgarası, kartın içinde her şey |
| Lüks konut siteleri | Siyah zemin, altın yaldız, "ayrıcalık" dili |

**Denenen ve elenen yönler:**

| Yön | Neden elendi |
|---|---|
| Önceki görünüm: tek font JetBrains Mono, hepsi büyük harf, gri kartlar | Soğuk ve teknik; 11–13 px büyük harfli metin telefonda okunmuyordu |
| Krem zemin, ince serif, kiremit vurgu | Herhangi bir markaya ait olabilirdi |
| Turkuaz su temalı degradeler | "Aqua" adının en kolay karşılığı; fotoğraflardaki akşam ışığıyla çelişiyordu |
| Afacad Flux ile tek aile | Sıcak ama sessiz; başlıkta kişilik kalmadı |

## 2. Temel kurallar

1. Kayısı (`lamp`) yalnız satılık daireyi, seçili olanı ya da koyu zemindeki tek ana eylemi gösterir. Süs için kullanılmaz.
2. Basılan şey yuvarlaktır (hap biçimi), inşa edilen şey köşelidir (pencere, plan, fotoğraf, tablo: yarıçap 0).
3. Bir görünümde tek dolu düğme vardır.
4. Başlıklar ve rakamlar Besley, geri kalan her şey Cabin ile yazılır. Üçüncü yazı tipi yoktur.
5. Büyük harfli etiket, başlık üstü küçük yazı ve renkli tek kelime kullanılmaz. Her yerde cümle düzeni.
6. En küçük metin 15 px, gövde 17 px (telefonda 16 px).
7. Aynı sayfadaki planlar aynı ölçekte çizilir: büyük daire büyük görünür.
8. İçerik JavaScript olmadan da görünür; hiçbir metin kaydırınca belirmez.
9. Gölge yalnız yüzen öğelerde (ipucu, menü, pencere) vardır.
10. Uydurma kanıt yoktur: yorum, ödül, canlı kamera, sayaç yazılmaz.

## 3. Renk

Renkler `hero.jpg` ve `horizon.jpg` fotoğraflarından ölçülerek seçildi.

| Rol | Ad | Değer | Karşıtlık ve sınır |
|---|---|---|---|
| Metin, dolu düğme, koyu bant | `lake` | `#12363D` | beyazda 12,96; `mist` üstünde 11,29; `dusk` üstünde 8,87 |
| Alt bilgi, düğme üstüne gelince | `lake-deep` | `#0C2A30` | beyaz metin 15,11 |
| İkincil metin | `lake-soft` | `#4A666C` | beyazda 6,16; `mist` üstünde 5,37; **`dusk` üstünde kullanılmaz** (4,22) |
| Alan kenarı | `field` | `#6B858A` | beyazda 3,93 (yalnız kenar) |
| Tablo çizgisi | `line` | `#C3D3D2` | yalnız çizgi |
| Sakin zemin | `mist` | `#E9F1F0` | |
| Zemin | `white` | `#FFFFFF` | |
| Akşam göğü | `dusk` | `#F2CEC1` | yalnız cephe çiziminin göğü ve ona bağlı bölümler |
| Yanan pencere | `lamp` | `#FCC97E` | `lake` üstünde 8,51; açık zeminde metin olarak kullanılmaz |
| Koyu zeminde ikincil metin | `foam` | `#B9CFCE` | `lake` üstünde 7,95 |
| Hata | `brick` | `#9B3A2C` | beyazda 6,92; her zaman yazıyla birlikte |
| Tamamlandı | `moss` | `#2F6A4F` | beyazda 6,37; her zaman yazıyla birlikte |

**Cephe renkleri** (`src/components/facade/houses.ts`): havadan görünüşteki binalarla aynı, akşam ışığına göre koyulaştırıldı. Yanan pencere her cephede en az 3:1.

| Ev | Görünüş | Gövde |
|---|---|---|
| 1, 2 | beyaz | `#617480`, `#647782` |
| 3 | adaçayı yeşili | `#47695A` |
| 4 | açık gri | `#776F78` |
| 5 | tuğla kırmızısı | `#8F4438` |
| 6 | açık taş | `#7D6A5C` |

## 4. Tipografi

| Rol | Font | Boyut | Satır | Ağırlık |
|---|---|---|---|---|
| Karşılama başlığı | Besley | `clamp(44px, 6.4vw, 112px)` | 1,0 | 500 |
| h1 | Besley | `clamp(36px, 4.6vw, 72px)` | 1,04 | 500 |
| h2 | Besley | `clamp(28px, 3.2vw, 50px)` | 1,08 | 500 |
| h3 | Besley | `clamp(20px, 1.6vw, 24px)` | 1,2 | 500 |
| Rakam (fiyat, alan, dakika) | Besley | bağlama göre | 1,2 | 500, sütunlarda `tabular-nums` |
| Giriş metni | Cabin | `clamp(18px, 1.45vw, 22px)` | 1,5 | 400 |
| Gövde | Cabin | 17 px (telefon 16) | 1,6 | 400, 600 |
| Küçük | Cabin | 15 px | 1,45 | 400, 600 |

- Besley, 19. yüzyıl İngiliz Clarendon'udur: istasyon ve dükkân tabelası geleneği. Cabin, Johnston ve Gill Sans'tan gelir. İkisi birlikte bir İngiliz göl kasabasının tabelalarını çağrıştırır.
- Satır uzunluğu en çok 68 karakter.
- Lisans: ikisi de SIL OFL 1.1. Dosyalar ve lisans metinleri `src/fonts/` içinde. Logo yazısı vektöre çevrilmiştir (JetBrains Mono, OFL).

## 5. Ölçüler

- Boşluk adımları: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px. Bölüm arası telefonda 64, masaüstünde 96–128.
- Köşe: 0 (inşa edilen), 9999 (basılan), 16 px (yalnız yüzen pencere). Başka değer yok.
- Dokunma hedefi en az 44 px. Cephe çizimindeki pencereler telefonda en az 24 × 26 px.
- İçerik genişliği en çok 1440 px; kenar payı 20 / 32 / 48 px.
- Kırılma: 640, 768, 1024, 1280.

## 6. Bileşenler

| Bileşen | Kural | Durumlar |
|---|---|---|
| `btn-solid` | Sayfanın ana eylemi, `lake` zemin | üstüne gelince `lake-deep`; odakta 3 px halka; devre dışıyken %50 |
| `btn-lamp` | Koyu zeminde ana eylem | aynı |
| `btn-line` | İkincil eylem, 1,5 px kenar | üstüne gelince `mist` |
| `link` | Metin içi bağlantı, altı çizili | üstüne gelince çizgi kalınlaşır |
| `chip` | Süzgeç; seçili olan dolu `lake` | `aria-pressed` |
| `field` | 52 px yükseklik, görünür etiket üstte | hata: `brick` kenar ve açıklama |
| `Elevation` | Altı evin görünüşü; pencere = daire | süzülünce sönük pencere; ipucu; telefonda ev seçilir |
| `Facade` | Tek ev; daire sayfasında bir pencere, ev sayfasında tümü | |
| `Plan` | Aynı ölçekte plan, köşeli zemin | |
| Tablo | Kenarlık yalnız satır arası; rakamlar sağa dayalı | telefonda iki satırlı kayda döner |
| Boş durum | Ne yapılacağını söyler ve oraya götürür | favoriler, karşılaştırma, sonuçsuz arama |

## 7. Hareket

- Geçişler 120–240 ms, `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Sayfadaki tek kurgulu hareket: cephe ilk görüldüğünde ışıklar 1,4 saniyede yanar. Bir kez olur.
- Kaydırınca beliren öğe, sürekli dönen ya da nabız atan süs yoktur.
- "Hareketi azalt" açıkken hiçbir şey hareket etmez, ışıklar baştan yanıktır.

## 8. Yap / yapma

| Yap | Yapma |
|---|---|
| "See all 125 homes" | "Learn more", "Submit" |
| "Home 1051, 1-bedroom flat, 54.3 m²" | "2-ROOM FLAT № 1051" |
| Rakamı cümlenin içinde ver | Dev rakam ve altında küçük etiket |
| Fotoğrafı çerçevesiz ve köşeli kullan | Yuvarlatılmış köşe, üstüne kart |
| Evleri gölden bulvara 6, 5, 4, 3, 2, 1 sırala | Sırayı ekrana göre değiştir |
| Çizimdeki pencereyi listeyle birlikte ver | Bilgiyi yalnız çizimde bırak |

## 9. Bilinen zayıflıklar

- `city-view.jpg` (gökdelenler) projenin çevresine uymuyor; bu yüzden hiçbir sayfada kullanılmıyor. Gerçek manzara fotoğrafı gerekiyor.
- `construction.jpg` ve `streets.jpg` başka mimariye ait binalar gösteriyor. Altyazılar bunu gizlemeyecek biçimde yazıldı; gerçek şantiye fotoğraflarıyla değişmeli.
- Dairenin cephedeki sütunu daire numarasının son hanesinden gelir. Gerçek kat planı bağlanınca `bayOf()` güncellenmeli.
- Plan görselleri 318–480 px; büyük ekranda yumuşak görünür. Vektör planlar gelince değişmeli.
- Koyu tema yok.
