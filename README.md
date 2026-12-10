# AQUA Residence — web sitesi

Tasarım kitinden üretilmiş Next.js 16 sitesi (App Router, React 19, TypeScript, Tailwind v4). Tüm sayfalar build sırasında statik üretilir.

> **Önemli:** Proje, konum (Blue Lake, Larkmere), şirket, telefon, e-posta, fiyatlar ve daire listesi **kurgusaldır**. Yayına almadan önce aşağıdaki dosyalardan gerçek verilerle değiştirin.

## Çalıştırma

```bash
npm install      # ilk sefer
npm run dev      # http://localhost:3000
npm run build && npm start   # üretim modu
```

Yayında alan adını `NEXT_PUBLIC_SITE_URL` ortam değişkenine yazın (örnek `.env.example`). Canonical, sitemap, robots, JSON-LD ve llms.txt bu adresi kullanır.

## Sayfalar

| Yol | İçerik |
| --- | --- |
| `/` | Ana sayfa: hero, proje hedefi, genel plan, kat planları, altyapı haritası, inşaat süreci, SSS, iletişim |
| `/apartments` | Daire kataloğu: filtreler, sıralama, filtreler URL'ye yazılır (paylaşılabilir) |
| `/apartments/[id]` | Daire detayı: özet, plan sekmeleri, favori / karşılaştır / paylaş, benzer daireler (125 sayfa) |
| `/floor-plans`, `/floor-plans/[type]` | Kat planları ve oda tipine göre sayfalar: stüdyo, 1, 2, 3 yatak odalı |
| `/genplan`, `/houses/[id]` | Genel plan, etaplar ve 6 binanın her biri için sayfa |
| `/location` | Konum: harita, ulaşım süreleri, çevredeki yerler, adres |
| `/purchase`, `/purchase/[method]` | Satın alma yolları + hesaplayıcı; mortgage, taksit, takas, uzaktan alım, peşin ödeme sayfaları |
| `/progress` | İnşaat ilerlemesi: bina bazında yüzde, kilometre taşları, çeyreklik foto raporlar |
| `/about`, `/documents`, `/contacts` | Geliştirici, dokümanlar (talep üzerine), ofisler |
| `/faq` | Sık sorulan sorular (gruplu) |
| `/journal`, `/journal/[slug]` | Blog / rehber yazıları |
| `/favorites`, `/compare` | Favoriler ve 4 daireye kadar karşılaştırma (tarayıcıda saklanır, arama motorlarına kapalı) |
| `/privacy` | Gizlilik bildirimi |

## SEO ve GEO (yapay zekâ aramaları)

- Her sayfada başlık, açıklama, canonical, Open Graph / Twitter kartı. Eksik yoksa `src/lib/seo.ts`.
- **Yapılandırılmış veri (JSON-LD):** Organization, WebSite, ApartmentComplex, Residence (binalar), Apartment + RealEstateListing + Offer (daireler), BreadcrumbList, FAQPage, HowTo, BlogPosting, RealEstateAgent (ofisler). Hepsi `src/lib/schema.ts`.
- **`/llms.txt` ve `/llms-full.txt`:** ChatGPT, Claude, Perplexity gibi asistanlar için sitenin özeti ve tüm bilgiler tek dosyada. Sayfalarla aynı veriden üretilir (`src/lib/llms.ts`).
- **`robots.txt`:** Arama motorları ve yapay zekâ botları (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…) açıkça izinli; favoriler ve karşılaştırma kapalı.
- **`sitemap.xml`:** 156 adres, `site.updatedAt` tarihiyle.
- Sayfaların başında alıntılanabilir kısa bir özet paragrafı ve görünür "Updated" tarihi var.
- Konum meta etiketleri (`geo.region`, `geo.placename`). Gerçek koordinatlar `site.ts` içindeki `location.geo` alanına girilince `geo.position` ve JSON-LD koordinatları da otomatik eklenir.

## Nereden düzenlenir

- **Marka, adres, telefon, e-posta, çalışma saatleri, ofisler, menü, footer, güncelleme tarihi:** `src/lib/site.ts`
- **Daireler, binalar, oda tipleri, bina bilgileri, inşaat yüzdeleri:** `src/lib/apartments.ts` — daireler şu an örnek veriyle üretiliyor; gerçek liste buraya (ya da bir API'ye) bağlanmalı.
- **Konum, çevredeki yerler, ulaşım:** `src/lib/content/location.ts`
- **Satın alma yolları (koşullar, adımlar, SSS):** `src/lib/content/purchase.ts`
- **SSS:** `src/lib/content/faq.ts`
- **Blog yazıları:** `src/lib/content/journal.ts`
- **İnşaat raporları, kilometre taşları, hakkımızda, dokümanlar:** `src/lib/content/project.ts`
- **Formlar:** `src/lib/leads.ts` — `submitLead()` şimdilik sadece konsola yazıyor; CRM / e-posta / webhook buraya bağlanır.
- **Bankalar ve faizler:** `src/components/purchase/Calculator.tsx` içindeki `BANKS` (kurgusal).
- **Renkler, font, tipografi, grid:** `src/app/globals.css` (`@theme` bloğu).
- **Görseller:** `src/assets/`

## Notlar

- Font: JetBrains Mono (OFL lisansı `public/fonts/OFL-LICENSE.txt`).
- `prefers-reduced-motion` açıksa animasyonlar kapanır.
