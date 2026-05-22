# Product Stock Management

Vue 3 admin paneli — ürün listesi, sunucu tarzı filtreleme/sayfalama ve stok güncelleme.

**Canlı demo:** [product-stock-management.vercel.app/inventory](https://product-stock-management.vercel.app/inventory)

---

## İçindekiler

1. [Project Setup](#1-project-setup)
2. [Technologies Used](#2-technologies-used)
3. [API & Data Layer](#3-api--data-layer)
4. [Features](#4-features)
5. [Architecture Notes](#5-architecture-notes)
6. [Design Trade-offs](#6-design-trade-offs)
7. [Known Limitations](#7-known-limitations)

---

## 1. Project Setup

**Gereksinimler:** Node.js 18+, npm

```bash
git clone <repository-url>
cd product-stock-management
npm install
npm run dev      # http://localhost:5173
npm run build    # Çıktı: dist/
npm run preview  # Production önizleme
```

`.env` gerekmez. Mock katmanı tarayıcıda çalışır. Konsol seed sıfırlama: `resetMockProducts()`

**Production:** Vercel üzerinde yayında — `vercel.json` SPA fallback ile client-side routing desteklenir.

---

## 2. Technologies Used

| Teknoloji | Neden? |
|-----------|--------|
| **Vue 3** (`<script setup>`) | Composition API, reaktif admin arayüzü |
| **Pinia** | Liste, filtre, loading/hata, stok kaydı için merkezi state |
| **Axios** | Mock interceptor ile şeffaf API entegrasyonu |
| **Vue Router** | Layout + lazy sayfalar |
| **Bootstrap 5 + Sass** | Grid, modal, spinner; özel SCSS ile responsive tablo-kart düzeni |
| **Vite** | Hızlı dev/build, `@` → `src/` alias |
| **Mock API** | Gerçek sunucu olmadan REST sözleşmesi ve sunucu tarafı filtre simülasyonu |

---

## 3. API & Data Layer

`mockServer.js`, Axios request interceptor ile `GET /api/products` ve `PATCH /api/products/:id/stock` isteklerini yakalar. 50 ürünlük seed + `localStorage` (`mock-products-v1`) birleşimi.

**Akış:** `Component` → `Pinia store` → `api/products.js` → `mockServer` → `mapApiProduct()` → UI

### GET /api/products — Query params

| Param | Açıklama |
|-------|----------|
| `search` | Ürün adı veya SKU (büyük/küçük harf duyarsız) |
| `status` | `active` \| `inactive` |
| `stock_status` | `in_stock` \| `out_of_stock` |
| `page` / `per_page` | Sayfalama (varsayılan 10) |

### PATCH /api/products/:id/stock

Body: `{ "stock_quantity": 42 }` — negatif değer → `422`.

Filtre ve sayfalama mock'ta sunucu tarafı simüle edilir; `meta.stats` filtrelenmiş kümeden hesaplanır. Client-side filtre tercih edilmedi — sayfalama ve istatistikler tek kaynaktan (`fetchProducts`) tutarlı kalır.

---

## 4. Features

- **Ürün listesi** — arama (ad + SKU, 400ms debounce), status / stok filtresi, sayfalama
- **Stok güncelleme** — satır modalı (`ProductStockModal`) veya header modalı (`HeaderStockUpdate`)
- **UI states** — skeleton loading, empty state, hata paneli, responsive kart düzeni (<768px)
- **Visual rules** — stok=0 → `out-of-stock` rozeti; stok 1–5 → `low-stock` rozeti; inactive → soluk satır
- **Business rules** — negatif stok yasak, fiyat salt okunur, düşük stok eşiği 1–5 adet

---

## 5. Architecture Notes

**Component ayrımı**
`ProductStockPage` orkestrasyon; `ProductFilterBar / ProductTable / Pagination / StatsCards` sunum (API bilgisi yok); `api/products.js + mockServer.js` transport ve simülasyon ayrı. İnce bileşenler, test edilebilir parçalar.

**Gereksiz API isteklerini engelleme**
Debounce (400ms liste / 300ms header), `AbortController`, `requestSeq / catalogSeq` ile yarışan yanıtlar iptal edilir; `saving` kilidi çift PATCH'i önler.

**State yönetimi**
Pinia domain state; `useInventoryList` fetch zamanlaması; composables form/debounce/toast; API katmanı snake_case → camelCase map.

**Production'da iyileştirmeler**
Gerçek backend + veritabanı, TypeScript + test suite, hedefli cache invalidation (PATCH sonrası tam reload yerine), auth, audit log, i18n.

---

## 6. Design Trade-offs

**Mock API (Axios interceptor)**
Ayrı bir mock sunucusu yerine `mockServer.js` ile Axios interceptor kullanıldı. Backend olmadan sayfalanmış liste, query filtreleri ve `meta.stats` gösterilebiliyor; UI katmanı gerçek backend'e geçişe hazır. Bedeli: auth, transaction, gerçek gecikme yok.

**localStorage ile stok kalıcılığı**
PATCH sonrası yalnızca `stock_quantity` + `updated_at` kaydedilir. Demo deneyiminde sayfa yenileyince stokların kaybolmaması için minimal kalıcılık. Bedeli: cihazlar arası senkron yok, çok sekmede last-write-wins.

**Sunucu tarafı filtre simülasyonu**
Filtre ve sayfalama mock'ta query param ile uygulanır, istemcide yapılmaz. Tablo, pagination ve stats tek `fetchProducts` kaynağından tutarlı kalır. Bedeli: ~50 ürün bellekte işlenir, büyük katalogda DB indeks şart.

**PATCH sonrası tam liste yenileme**
Başarılı stok güncellemesinden sonra `loadProducts()` ile liste yenilenir. Filtre aktifken stats ve sayfa sınırları tutarlı kalır. Bedeli: ek round-trip; ileride hedefli cache invalidation ile iyileştirilebilir.

**Kapsam: yalnızca stok güncelleme**
Sadece `PATCH .../stock` implemente edildi; fiyat salt okunur, ürün CRUD yok. Case odağı envanter listesi + stok operasyonu. Bedeli: ad, fiyat, durum UI'dan değiştirilemez.

---

## 7. Known Limitations

**Mock & veri katmanı**
- Stok yalnızca o tarayıcıda kalır; ziyaretçiler arası paylaşım yok.
- Çok sekmede last-write-wins; auth, rol, audit log yok.
- Sadece liste + stok PATCH; ürün CRUD yok.

**localStorage riskleri**
Cache temizleme, gizli mod veya farklı cihazda güncellemeler kaybolur. Düz metin, manipüle edilebilir; production stok kaynağı olamaz.

**Uygulama sınırları**
- Filtre/stats ~50 ürünlük seed üzerinde bellekte çalışır; büyük katalog için DB indeks gerekir.
- Arama basit substring; fuzzy/aksan desteği yok.
- PATCH sonrası tam `loadProducts()` — hedefli invalidation yok.
- `/dashboard`, `/orders` placeholder; yalnızca `/inventory` işlevsel.

---