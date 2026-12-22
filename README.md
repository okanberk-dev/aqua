# AQUA Residence — web sitesi

Next.js 16 sitesi (App Router, React 19, TypeScript, Tailwind v4). Tüm sayfalar build sırasında statik üretilir. Site dili İngilizcedir (en-GB). Görünümün kuralları ve gerekçesi: [`docs/TASARIM.md`](docs/TASARIM.md).

> **Önemli:** Proje, konum (Blue Lake, Larkmere), şirket, telefon, e-posta, fiyatlar ve daire listesi **kurgusaldır**. Yayına almadan önce aşağıdaki dosyalardan gerçek verilerle değiştirin.
>
> **Formlar henüz hiçbir yere gitmiyor.** Ziyaretçi onay mesajı görür, ama `src/lib/leads.ts` içindeki `submitLead()` talebi yalnız konsola yazar. Gerçek ziyaretçi gelmeden önce CRM, e-posta ya da webhook buraya bağlanmalı.

## Çalıştırma

```bash
npm install      # ilk sefer
npm run dev      # http://localhost:3000
npm run build && npm start   # üretim modu
npx tsc --noEmit && npm run lint   # göndermeden önce
```

Yayında alan adını `NEXT_PUBLIC_SITE_URL` ortam değişkenine yazın (örnek `.env.example`). Canonical, sitemap, robots, yapılandırılmış veri, paylaşım görselleri ve llms.txt bu adresi kullanır. Değer build sırasında okunur; **alan adı değişince yeniden build gerekir.**

## Sayfalar

| Yol | İçerik |
| --- | --- |
| `/` | Ana sayfa: karşılama, altı evin çizimi (yanan her pencere satılık bir daire), genel plan, kat planları, yürüme mesafeleri, inşaat, aylık maliyet, sorular |
| `/apartments` | Daire kataloğu: süzgeç ve sıralama adrese yazılır, liste paylaşılabilir |
| `/apartments/[id]` | Daire: ölçekli plan, odalar, evdeki yeri, ödeme örnekleri, benzer daireler (125 sayfa) |
| `/prices` | 125 dairenin fiyat listesi, `/prices.csv` olarak da iner |
| `/floor-plans`, `/floor-plans/[type]` | Kat planları ve oda tipine göre sayfalar: stüdyo, 1, 2, 3 yatak odalı |
| `/genplan`, `/houses/[id]` | Genel plan, etaplar ve altı evin her biri |
| `/location` | Konum: harita, ulaşım süreleri, çevredeki yerler |
| `/purchase`, `/purchase/[method]` | Ödeme yolları ve hesaplayıcı; mortgage, taksit, takas, uzaktan alım, peşin ödeme |
| `/progress` | İnşaat: ev bazında yüzde, kilometre taşları, çeyreklik raporlar |
| `/about`, `/documents`, `/contacts` | Geliştirici, belgeler (talep üzerine), ofisler |
| `/faq` | Sorular ve yanıtlar |
| `/journal`, `/journal/[slug]` | Rehber yazıları |
| `/favorites`, `/compare` | Kaydedilenler ve dört daireye kadar karşılaştırma (tarayıcıda saklanır, `noindex`) |
| `/privacy` | Gizlilik bildirimi |

## SEO, GEO ve AEO

**Arama motorları**

- Her sayfanın başlığı (en çok 60 karakter), açıklaması, canonical adresi ve kendi paylaşım görseli vardır: `src/lib/seo.ts`. Görseller sayfayla aynı veriden çizilir: `src/lib/social.ts`, `src/app/social/[file]`.
- `sitemap.xml`: 157 adres, son değişiklik tarihi ve resimleriyle.
- Bilinmeyen daire, ev ya da yazı adresi gerçek **404** döner: `src/proxy.ts`. Bu dosya geçerli adresleri veriden okur; yeni bir dinamik yol eklenince oraya da eklenmeli.
- Güvenlik başlıkları ve resim ayarları: `next.config.ts`.

**Yapılandırılmış veri (JSON-LD)**, hepsi `src/lib/schema.ts`

- Organization, WebSite, ApartmentComplex (proje ve evler), Apartment + RealEstateListing + Offer (daireler), FloorPlan, ItemList, BreadcrumbList, FAQPage, HowTo, BlogPosting, RealEstateAgent (ofisler), Dataset (fiyat listesi).
- Sayfadaki düğümler `@id` ile birbirine bağlanır; sayfada görünmeyen bilgi veriye yazılmaz.

**Yapay zekâ aramaları ve yanıt motorları**

- `/llms.txt` (özet) ve `/llms-full.txt` (bütün bilgiler): sayfalarla aynı veriden üretilir, `src/lib/llms.ts`.
- `/prices.csv` ve `/feed.xml`: fiyat listesi ve rehberler makinenin okuyacağı biçimde.
- `robots.txt`: GPTBot, ClaudeBot, PerplexityBot, Google-Extended ve benzerleri adıyla izinli. Biri kapatılacaksa `src/app/robots.ts`.
- Her sayfa sorunun kısa yanıtıyla başlar; bu paragraf `data-answer` taşır ve `speakable` olarak işaretlidir.

Gerçek koordinatlar `src/lib/site.ts` içindeki `location.geo` alanına yazılınca meta etiketlere ve yapılandırılmış veriye kendiliğinden eklenir.

## Nereden düzenlenir

- **Marka, adres, telefon, e-posta, çalışma saatleri, ofisler, menüler, güncelleme tarihi:** `src/lib/site.ts`
- **Daireler, evler, oda tipleri, inşaat yüzdeleri:** `src/lib/apartments.ts`. Daireler şu an örnek veriyle üretiliyor; gerçek liste buraya (ya da bir API'ye) bağlanmalı.
- **Kat planları** (santimetre olarak çizim): `src/lib/plans.ts`
- **Evlerin çizimi ve renkleri:** `src/lib/facade.ts`; sahneler (sıra, göl, inşaat): `src/lib/scenes.ts`
- **Konum, çevredeki yerler, ulaşım:** `src/lib/content/location.ts`
- **Ödeme yolları, bankalar, faizler:** `src/lib/content/purchase.ts`
- **Sorular:** `src/lib/content/faq.ts`
- **Rehber yazıları:** `src/lib/content/journal.ts`
- **İnşaat raporları, kilometre taşları, hakkımızda, belgeler:** `src/lib/content/project.ts`
- **Formlar:** `src/lib/leads.ts`
- **Renkler, yazı tipleri, temel öğeler:** `src/app/globals.css`
- **Fotoğraflar:** `src/assets/photos/`

Fiyatlar ve daire sayıları metinlerde elle yazılmaz, veriden gelir: veri değişince sayfalar, yapılandırılmış veri, paylaşım görselleri ve llms.txt birlikte değişir. İçeriği değiştirdikten sonra `site.updatedAt` tarihini de güncelleyin; taksit süreleri de bu tarihten teslim çeyreğine kadar sayılır.

**Teslim tarihleri** bunun dışındadır: evlerin tarihi `apartments.ts` içindedir, ama bazı cümlelerde de geçer. Bir tarih değişince hepsini bulmak için `grep -rnE "Q[1-4] 20[0-9]{2}" src` çalıştırın.

## Notlar

- Yazı tipleri: Besley ve Cabin (SIL OFL 1.1, lisanslar `src/fonts/`).
- “Hareketi azalt” ayarı açıksa hiçbir şey hareket etmez.
- Yayından sonra her resmin ilk isteği yavaştır, çünkü o anda küçültülür. Sonrakiler önbellekten gelir.
