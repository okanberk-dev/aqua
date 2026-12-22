# Tasarım dili: AQUA Residence

Bu belge sitenin görünümü için tek doğruluk kaynağıdır. Değerler `src/app/globals.css` içindeki `@theme` bloğunda karşılığını bulur; evlerin çizimi `src/lib/facade.ts`, sahneler `src/lib/scenes.ts`, kat planları `src/lib/plans.ts` içindedir. Yeni bir renk, yazı tipi ya da bileşen önce buraya, sonra koda girer.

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
8. İçerik JavaScript olmadan da görünür; hiçbir metin kaydırınca belirmez. Çizimler fareyle kısa yoldur: aynı evler sayfada metin ve bağlantı olarak da vardır, bu yüzden çizimdeki pencereler ekran okuyucudan gizlidir.
9. Gölge yalnız yüzen öğelerde (ipucu, menü, pencere, karşılaştırma çubuğu) vardır.
10. Uydurma kanıt yoktur: yorum, ödül, canlı kamera, sayaç yazılmaz.
11. “2-bedroom” gibi tireli sözcükler satır sonunda bölünmez (`keep()`), rakam birimiyle birlikte kalır.
12. Hiçbir sayfa 320 px genişlikte yana kaymaz. Yana kayan tek yer karşılaştırma tablosunun ve telefondaki cephenin kendi alanıdır.

## 3. Renk

Renkler `hero.jpg` ve `horizon.jpg` fotoğraflarından ölçülerek seçildi.

| Rol | Ad | Değer | Karşıtlık ve sınır |
|---|---|---|---|
| Metin, dolu düğme, koyu bant | `lake` | `#12363D` | beyazda 12,96; `mist` üstünde 11,29; `dusk` üstünde 8,87 |
| Alt bilgi, düğme üstüne gelince | `lake-deep` | `#0C2A30` | beyaz metin 15,11 |
| İkincil metin | `lake-soft` | `#4A666C` | beyazda 6,16; `mist` üstünde 5,37; **`dusk` üstünde kullanılmaz** (4,22), orada yerini `lake` alır |
| Alan kenarı | `field` | `#6B858A` | beyazda 3,93 (yalnız kenar) |
| Tablo çizgisi | `line` | `#C3D3D2` | yalnız çizgi |
| Sakin zemin | `mist` | `#E9F1F0` | |
| Zemin | `white` | `#FFFFFF` | |
| Akşam göğü | `dusk` | `#F2CEC1` | yalnız cephe çiziminin göğü ve ona bağlı bölümler |
| Yanan pencere | `lamp` | `#FCC97E` | `lake` üstünde 8,51; açık zeminde metin olarak kullanılmaz |
| Koyu zeminde ikincil metin | `foam` | `#B9CFCE` | `lake` üstünde 7,95 |
| Hata | `brick` | `#9B3A2C` | beyazda 6,92; her zaman yazıyla birlikte |
| Tamamlandı | `moss` | `#2F6A4F` | beyazda 6,37; her zaman yazıyla birlikte |

**Cephe renkleri** (`src/lib/facade.ts`): havadan görünüşteki binalarla aynı, akşam ışığına göre koyulaştırıldı. Yanan pencere her cephede en az 3:1. Evler her zaman akşam ışığında çizilir; gündüz hâli yoktur.

| Ev | Görünüş | Gövde |
|---|---|---|
| 1, 2 | beyaz | `#617480`, `#647782` |
| 3 | adaçayı yeşili | `#47695A` |
| 4 | açık gri | `#776F78` |
| 5 | tuğla kırmızısı | `#8F4438` |
| 6 | açık taş | `#7D6A5C` |

**Harita ve göl renkleri** yalnız çizimlerde geçer: su `#8DB7B6`, ağaç `#A9C4B4`, tepeler `#E6B9AC` ve `#CF9C93`, çamlar `#1D4440`. Metin rengi olarak kullanılmaz.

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
- Lisans: ikisi de SIL OFL 1.1. Dosyalar ve lisans metinleri `src/fonts/` içinde. `src/fonts/static/` yalnız paylaşım görselleri içindir ve harf aralığı (kerning) verisi taşımaz; görseli çizen araç bu veriyi çizimde kullanıp ölçümde kullanmadığı için sözcük araları açılıyordu.
- **Logo:** dört pencereli küçük bir ev, pencerelerinden biri yanıyor; yanında Besley 500 ile “AQUA Residence”. Site simgesi (`icon.svg`, `favicon.ico`, `apple-icon.png`, `icon-*.png`) aynı işarettir.

## 5. Ölçüler

- Boşluk adımları: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px. Bölüm arası telefonda 64, masaüstünde 96–128.
- Köşe: 0 (inşa edilen), 9999 (basılan), 16 px (yalnız yüzen pencere). Başka değer yok.
- Dokunma hedefi en az 44 px. Cephe çizimindeki pencereler telefonda en az 24 × 26 px.
- İçerik genişliği en çok 1440 px; kenar payı 20 / 32 / 48 px.
- Kırılma: 640, 768, 1024, 1280.

## 6. Bileşenler

### Temel öğeler (`globals.css`)

| Öğe | Kural | Durumlar |
|---|---|---|
| `btn-solid` | Sayfanın ana eylemi, `lake` zemin | üstüne gelince `lake-deep`; odakta 3 px halka; devre dışıyken %50 |
| `btn-lamp` | Koyu zeminde ana eylem | aynı |
| `btn-line` | İkincil eylem, 1,5 px kenar | üstüne gelince `mist` |
| `btn-icon` | 44 px yuvarlak simge düğmesi | basılıyken içinde 36 px yanan daire (`lamp`) |
| `link` | Metin içi bağlantı, altı çizili | üstüne gelince çizgi kalınlaşır |
| `chip` | Süzgeç; seçili olan her zeminde dolu `lake` | `aria-pressed`, `aria-current` |
| `field` | 52 px yükseklik, görünür etiket üstte | hata: `brick` kenar ve açıklama |
| `table` | Kenarlık yalnız satır arası; rakamlar sağa dayalı | telefonda `.fold` ile iki satırlı kayda, `.stack` ile “ad üstte, değerler altta” düzenine döner |

### Evler ve sahneler

| Bileşen | Kural |
|---|---|
| `Elevation` | Ana sayfadaki altı ev. Tek parça işaretlemedir: 125 pencereyi ayrı React öğesi yapmak telefonu açılışta meşgul ediyordu. Boy ve bütçe seçimi pencereleri söndürür. Telefonda 2180 px, tablette 1440 px genişlikte bir şerittir; ilk evden başlar ve parmakla kayar. Işıklar, çizimin üst kenarı ekranın alt üçte birini geçince yanar; ölçü çizimin görünen oranı değildir, çünkü telefonda şerit hiçbir zaman ekrana sığmaz |
| `Row` | Altı ev, verilen daireler yanık; oda tipi sayfalarının başında ve boş listelerde, hep `dusk` üstünde |
| `Facade` | Tek ev; daire sayfasında bir pencere, ev sayfasında tümü yanar, katlar solda numaralıdır |
| `Scene` | `/scenes/*.svg` dosyalarından biri: sıra, göl, inşaat, tek ev. Sayfaya gömülmez, resim olarak yüklenir |
| `BuildRow` | Altı ev inşaatın geldiği yere kadar dolu, kalanı kat çizgileriyle ana hat |
| `PostArt` | Rehber yazıları stok fotoğrafla değil, sitenin kendi verisinden bir çizimle açılır |

### Planlar

| Bileşen | Kural |
|---|---|
| `PlanImage` | Planlar vektördür, santimetre olarak `src/lib/plans.ts` içinde tutulur; kart, sayfa, paylaşım görseli ve `/plans/*.svg` aynı çizimdir |
| `PlanToScale`, `ScaleBar` | Aynı listedeki planlar aynı ölçekte ve aynı çizginin üstünde durur; yanlarında iki metrelik ölçek vardır |
| `PlanWithRooms` | Oda adı ve alanı planın içine yazılır. Etiket mobilyaya, kapıya ve duvara değmez; oda adı ancak sığdığı genişlikten sonra görünür, daha küçükte yalnız alan yazar. Tam liste yanındaki tablodadır |

### Listeler ve sayılar

| Bileşen | Kural |
|---|---|
| `HomeCard`, `HomeList` | Kutu yoktur: plan bir çizginin üstünde, metin altında. Yan yana kartların çizgisi aynı hizadadır. Düğmeler fiyatın yanına sığmazsa üstüne geçer |
| `HomesTable` | Fiyat listesi; tüm satır bağlantıdır |
| `CompareTable`, `CompareBar` | En çok dört daire; en iyi değer yazıyla da söylenir (“£89,600, lowest”), yalnız kalınlıkla değil. Çubuk ilk daire eklenince belirir |
| `EmptyHomes` | Boş listede ne yapılacağını söyler ve altı evin sırasıyla oraya götürür |
| `TravelBars` | Tek renk, sıfırdan başlayan çubuk, değer çubuğun ucunda |
| `WalkingAxis` | Avludan yürüme dakikaları bir eksende. 1180 px altında etiketler birbirine değeceği için liste olur |
| `AreaMap` | Çizim harita ve aynı yerlerin listesi; tür seçince ötekiler solar |
| `PriceExample` | Gerçek bir dairenin fiyatı nasıl ödenir: dolu kısım baştan verilen, çizgili kısım kalan |

### Sayfa kurgusu

- `PageIntro`: yol, başlık, sorunun kısa yanıtı. Yanıt paragrafı `data-answer` taşır; sesli yardımcılar bunu okur.
- `VisitBand`: çoğu sayfanın sonu. Tek ana eylem “Book a visit”, yanında telefon.
- **Karşılama:** metin gökyüzünde durur, evin üstüne gelmez. 768 px üstünde resim alt kenarına oturur ve genişlikle büyür, böylece çatılar her zaman alt kenardan 27vw yukarıdadır. Telefonda gökyüzü daha geniş olan ayrı bir kesit (`hero-tall.jpg`) kullanılır.
- **Paylaşım görselleri** (`/social/*.png`, 1200 × 630): her sayfanın kendi görseli vardır ve sayfayla aynı veriden çizilir. İki satıra çıkacak başlık küçültülür, metin çatıların üstünde kalır.

## 7. Hareket

- Geçişler 120–240 ms, `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Sitedeki tek kurgulu hareket: ana sayfadaki cephe ilk görüldüğünde ışıklar 1,4 saniyede yanar. Bir kez olur.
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
| “home”, “flat”, “keys”, “site plan”, “instalment” | “apartment unit”, “handover”, “genplan”, “installment” (yalnız adreste kaldı) |

## 9. Bilinen zayıflıklar

- `construction.jpg` ve `streets.jpg` başka mimariye ait binalar gösteriyor. Altyazılar bunu gizlemeyecek biçimde yazıldı; gerçek şantiye ve çevre fotoğraflarıyla değişmeli.
- `city-view.jpg` (gökdelenler) projenin çevresine uymuyor; hiçbir sayfada kullanılmıyor.
- Ev 1 ve 2 fotoğrafta beyaz, çizimde mavi gridir. Beyaz duvarda yanan pencere seçilmiyordu (3:1 kuralı).
- Dairenin cephedeki sütunu daire numarasından gelir. Gerçek kat planı bağlanınca `bayOf()` (`src/lib/apartments.ts`) güncellenmeli.
- Planlar örnek veriye göre çizildi. Gerçek planlar gelince `src/lib/plans.ts` içindeki ölçüler değişmeli; etiketlerin yeri de yeniden bakılmalı.
- Küçük planlarda tuvalet ve duşun yalnız alanı yazar, adı yandaki tablodan okunur.
- Fotoğraflar WebP'dir. AVIF daha küçük olurdu ama küçük bir sunucuda 5–8 kat yavaş üretiliyor; ilk ziyaretçi beklerdi. Yine de yayından sonra her resmin ilk isteği yavaştır.
- Koyu tema yok.
