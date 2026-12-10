# AQUA Residence — web sitesi

`../01_ekranlar` içindeki tasarım kitinden üretilmiş Next.js 16 sitesi (App Router, React 19, TypeScript, Tailwind v4).

## Çalıştırma

```bash
npm install      # ilk sefer
npm run dev      # http://localhost:3000
npm run build && npm start   # üretim modu
```

## Sayfalar

| Yol | İçerik |
| --- | --- |
| `/` | Ana sayfa: hero, proje hedefi, genel plan, kat planları, altyapı haritası, inşaat süreci, iletişim |
| `/apartments` | Daire seçimi: filtreler (oda, bina, kat, alan, fiyat, avantajlar), sonuç listesi |
| `/apartments/[id]` | Daire detayı: plan sekmeleri, avantajlar, benzer daireler, soru formu (125 sayfa statik üretilir) |
| `/purchase` | Mortgage programları, kredi hesaplayıcı, diğer satın alma yolları |
| `/favorites` | Kalpli daireler (tarayıcıda, localStorage) |

## Nereden düzenlenir

- **Marka, telefon, e-posta, ofisler, menü:** `src/lib/site.ts`
- **Daireler, binalar, planlar:** `src/lib/apartments.ts` — şu an örnek veri üretiliyor; gerçek liste buraya (ya da bir API'ye) bağlanmalı.
- **Formlar:** `src/lib/leads.ts` — `submitLead()` şimdilik sadece konsola yazıyor; CRM / e-posta / webhook buraya bağlanır.
- **Bankalar ve faizler:** `src/components/purchase/Calculator.tsx` içindeki `BANKS` (kurgusal).
- **Renkler, font, tipografi, grid:** `src/app/globals.css` (`@theme` bloğu, `../04_tokens` ile aynı değerler).
- **Görseller:** `src/assets/` — tasarım kitinin orijinal PNG'lerinden kırpıldı.

## Notlar

- Font: JetBrains Mono (OFL lisansı `public/fonts/OFL-LICENSE.txt`).
- `prefers-reduced-motion` açıksa animasyonlar kapanır.
