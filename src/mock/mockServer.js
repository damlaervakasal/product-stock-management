import axios from "axios";

const RAW_PRODUCTS = [
  { id: 1,  name: "Basic T-Shirt",              sku: "SKU-001", price: 499.90,  stock_quantity: 12,  is_active: true,  updated_at: "2026-05-05" },
  { id: 2,  name: "Slim Fit Jeans",             sku: "SKU-002", price: 1299.90, stock_quantity: 0,   is_active: true,  updated_at: "2026-05-10" },
  { id: 3,  name: "Hooded Sweatshirt",          sku: "SKU-003", price: 899.90,  stock_quantity: 34,  is_active: true,  updated_at: "2026-04-28" },
  { id: 4,  name: "Leather Jacket",             sku: "SKU-004", price: 3499.90, stock_quantity: 5,   is_active: false, updated_at: "2026-03-15" },
  { id: 5,  name: "Summer Dress",               sku: "SKU-005", price: 749.90,  stock_quantity: 0,   is_active: true,  updated_at: "2026-05-12" },
  { id: 6,  name: "Cargo Pants",                sku: "SKU-006", price: 999.90,  stock_quantity: 22,  is_active: true,  updated_at: "2026-05-01" },
  { id: 7,  name: "Polo Shirt",                 sku: "SKU-007", price: 599.90,  stock_quantity: 0,   is_active: false, updated_at: "2026-02-20" },
  { id: 8,  name: "Denim Shorts",               sku: "SKU-008", price: 649.90,  stock_quantity: 18,  is_active: true,  updated_at: "2026-05-08" },
  { id: 9,  name: "Wool Coat",                  sku: "SKU-009", price: 4999.90, stock_quantity: 3,   is_active: true,  updated_at: "2026-04-10" },
  { id: 10, name: "Striped Socks Set",          sku: "SKU-010", price: 149.90,  stock_quantity: 200, is_active: true,  updated_at: "2026-05-14" },
  { id: 11, name: "Athletic Shorts",            sku: "SKU-011", price: 449.90,  stock_quantity: 41,  is_active: true,  updated_at: "2026-05-03" },
  { id: 12, name: "Trench Coat",                sku: "SKU-012", price: 2899.90, stock_quantity: 0,   is_active: false, updated_at: "2026-01-30" },
  { id: 13, name: "Graphic Tee",                sku: "SKU-013", price: 399.90,  stock_quantity: 77,  is_active: true,  updated_at: "2026-05-13" },
  { id: 14, name: "Chino Pants",                sku: "SKU-014", price: 1099.90, stock_quantity: 14,  is_active: true,  updated_at: "2026-04-25" },
  { id: 15, name: "Sports Bra",                 sku: "SKU-015", price: 349.90,  stock_quantity: 56,  is_active: true,  updated_at: "2026-05-09" },
  { id: 16, name: "Puffer Jacket",              sku: "SKU-016", price: 2199.90, stock_quantity: 9,   is_active: true,  updated_at: "2026-04-18" },
  { id: 17, name: "Maxi Skirt",                 sku: "SKU-017", price: 849.90,  stock_quantity: 0,   is_active: true,  updated_at: "2026-05-11" },
  { id: 18, name: "Linen Shirt",                sku: "SKU-018", price: 799.90,  stock_quantity: 31,  is_active: false, updated_at: "2026-03-05" },
  { id: 19, name: "Running Tights",             sku: "SKU-019", price: 699.90,  stock_quantity: 25,  is_active: true,  updated_at: "2026-05-06" },
  { id: 20, name: "Oversized Blazer",           sku: "SKU-020", price: 1899.90, stock_quantity: 7,   is_active: true,  updated_at: "2026-04-30" },
  { id: 21, name: "Turtleneck Sweater",         sku: "SKU-021", price: 1199.90, stock_quantity: 0,   is_active: false, updated_at: "2026-02-14" },
  { id: 22, name: "Wrap Dress",                 sku: "SKU-022", price: 999.90,  stock_quantity: 19,  is_active: true,  updated_at: "2026-05-07" },
  { id: 23, name: "Bomber Jacket",              sku: "SKU-023", price: 1599.90, stock_quantity: 11,  is_active: true,  updated_at: "2026-04-22" },
  { id: 24, name: "Yoga Pants",                 sku: "SKU-024", price: 549.90,  stock_quantity: 63,  is_active: true,  updated_at: "2026-05-04" },
  { id: 25, name: "Button-Down Shirt",          sku: "SKU-025", price: 899.90,  stock_quantity: 0,   is_active: true,  updated_at: "2026-05-15" },
  { id: 26, name: "Mini Skirt",                 sku: "SKU-026", price: 649.90,  stock_quantity: 28,  is_active: true,  updated_at: "2026-05-02" },
  { id: 27, name: "Fleece Pullover",            sku: "SKU-027", price: 749.90,  stock_quantity: 45,  is_active: false, updated_at: "2026-03-20" },
  { id: 28, name: "Palazzo Pants",              sku: "SKU-028", price: 899.90,  stock_quantity: 0,   is_active: true,  updated_at: "2026-05-10" },
  { id: 29, name: "Denim Jacket",               sku: "SKU-029", price: 1499.90, stock_quantity: 16,  is_active: true,  updated_at: "2026-04-15" },
  { id: 30, name: "Halter Top",                 sku: "SKU-030", price: 299.90,  stock_quantity: 88,  is_active: true,  updated_at: "2026-05-13" },
  { id: 31, name: "Formal Trousers",            sku: "SKU-031", price: 1399.90, stock_quantity: 6,   is_active: true,  updated_at: "2026-04-28" },
  { id: 32, name: "Cropped Hoodie",             sku: "SKU-032", price: 649.90,  stock_quantity: 0,   is_active: false, updated_at: "2026-02-01" },
  { id: 33, name: "Velvet Blazer",              sku: "SKU-033", price: 2499.90, stock_quantity: 4,   is_active: true,  updated_at: "2026-04-05" },
  { id: 34, name: "Swim Trunks",                sku: "SKU-034", price: 399.90,  stock_quantity: 52,  is_active: true,  updated_at: "2026-05-08" },
  { id: 35, name: "Off-Shoulder Top",           sku: "SKU-035", price: 449.90,  stock_quantity: 0,   is_active: true,  updated_at: "2026-05-12" },
  { id: 36, name: "Corduroy Pants",             sku: "SKU-036", price: 1099.90, stock_quantity: 23,  is_active: false, updated_at: "2026-03-10" },
  { id: 37, name: "Tank Top",                   sku: "SKU-037", price: 249.90,  stock_quantity: 134, is_active: true,  updated_at: "2026-05-14" },
  { id: 38, name: "Parka Jacket",               sku: "SKU-038", price: 3199.90, stock_quantity: 8,   is_active: true,  updated_at: "2026-04-20" },
  { id: 39, name: "Knit Cardigan",              sku: "SKU-039", price: 1299.90, stock_quantity: 0,   is_active: true,  updated_at: "2026-05-11" },
  { id: 40, name: "Biker Shorts",               sku: "SKU-040", price: 349.90,  stock_quantity: 71,  is_active: true,  updated_at: "2026-05-05" },
  { id: 41, name: "Formal Dress",               sku: "SKU-041", price: 1999.90, stock_quantity: 10,  is_active: true,  updated_at: "2026-04-12" },
  { id: 42, name: "Windbreaker",                sku: "SKU-042", price: 1699.90, stock_quantity: 0,   is_active: false, updated_at: "2026-01-15" },
  { id: 43, name: "Printed Leggings",           sku: "SKU-043", price: 499.90,  stock_quantity: 39,  is_active: true,  updated_at: "2026-05-03" },
  { id: 44, name: "Satin Blouse",               sku: "SKU-044", price: 849.90,  stock_quantity: 17,  is_active: true,  updated_at: "2026-04-27" },
  { id: 45, name: "Utility Vest",               sku: "SKU-045", price: 999.90,  stock_quantity: 0,   is_active: true,  updated_at: "2026-05-09" },
  { id: 46, name: "Sweatpants",                 sku: "SKU-046", price: 699.90,  stock_quantity: 48,  is_active: true,  updated_at: "2026-05-06" },
  { id: 47, name: "Sequin Top",                 sku: "SKU-047", price: 799.90,  stock_quantity: 6,   is_active: false, updated_at: "2026-02-28" },
  { id: 48, name: "Lace Dress",                 sku: "SKU-048", price: 1599.90, stock_quantity: 13,  is_active: true,  updated_at: "2026-04-08" },
  { id: 49, name: "Compression Shirt",          sku: "SKU-049", price: 599.90,  stock_quantity: 0,   is_active: true,  updated_at: "2026-05-13" },
  { id: 50, name: "Classic Chinos",             sku: "SKU-050", price: 1199.90, stock_quantity: 29,  is_active: true,  updated_at: "2026-05-01" },
];

const STORAGE_KEY = "mock-products-v1";

function getDefaultProducts() {
  return RAW_PRODUCTS.map((p) => ({ ...p }));
}

function isValidStoredList(data) {
  if (!Array.isArray(data) || data.length === 0) return false;
  return data.every(
    (p) =>
      p &&
      typeof p.id === "number" &&
      typeof p.stock_quantity === "number" &&
      typeof p.is_active === "boolean",
  );
}

function mergeWithDefaults(saved) {
  const savedById = new Map(saved.map((p) => [p.id, p]));
  return getDefaultProducts().map((defaults) => {
    const stored = savedById.get(defaults.id);
    if (!stored) return defaults;
    return {
      ...defaults,
      stock_quantity: stored.stock_quantity,
      updated_at: stored.updated_at ?? defaults.updated_at,
    };
  });
}

function loadProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProducts();

    const saved = JSON.parse(raw);
    if (!isValidStoredList(saved)) {
      console.warn("[MockServer] Geçersiz kayıt silindi, varsayılan veri kullanılıyor.");
      localStorage.removeItem(STORAGE_KEY);
      return getDefaultProducts();
    }

    return mergeWithDefaults(saved);
  } catch (err) {
    console.warn("[MockServer] localStorage okunamadı:", err);
    return getDefaultProducts();
  }
}

function persistProducts() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (err) {
    console.warn("[MockServer] localStorage yazılamadı:", err);
  }
}

export function resetMockProducts() {
  products = getDefaultProducts();
  localStorage.removeItem(STORAGE_KEY);
  console.info("[MockServer] Veri sıfırlandı — orijinal seed yüklendi.");
}

if (typeof window !== "undefined") {
  window.resetMockProducts = resetMockProducts;
}

let products = loadProducts();

const LOW_STOCK_THRESHOLD = 5;

function computeProductStats(filtered) {
  return {
    total_products: filtered.length,
    active_products: filtered.filter((p) => p.is_active).length,
    out_of_stock: filtered.filter((p) => p.stock_quantity === 0).length,
    low_stock: filtered.filter(
      (p) => p.stock_quantity > 0 && p.stock_quantity <= LOW_STOCK_THRESHOLD,
    ).length,
  };
}

function handleGetProducts(params) {
  const search      = (params.get("search")       || "").toLowerCase().trim();
  const status      = params.get("status")        || "";
  const stockStatus = params.get("stock_status")  || "";
  const page        = parseInt(params.get("page")     || "1",  10);
  const perPage     = parseInt(params.get("per_page") || "10", 10);

  let filtered = products.filter((product) => {
    if (search) {
      const nameMatch = product.name.toLowerCase().includes(search);
      const skuMatch  = product.sku.toLowerCase().includes(search);
      if (!nameMatch && !skuMatch) return false;
    }

    if (status === "active"   && !product.is_active) return false;
    if (status === "inactive" &&  product.is_active) return false;

    if (stockStatus === "in_stock"     && product.stock_quantity === 0) return false;
    if (stockStatus === "out_of_stock" && product.stock_quantity  >  0) return false;

    return true;
  });

  const total     = filtered.length;
  const lastPage  = Math.max(1, Math.ceil(total / perPage));
  const safePage  = Math.min(Math.max(1, page), lastPage);
  const start     = (safePage - 1) * perPage;
  const pageItems = filtered.slice(start, start + perPage);

  return {
    data: pageItems,
    meta: {
      current_page: safePage,
      last_page:    lastPage,
      total,
      stats: computeProductStats(filtered),
    },
  };
}

function handleUpdateStock(id, stockQuantity) {
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  products[index] = {
    ...products[index],
    stock_quantity: stockQuantity,
    updated_at: new Date().toISOString().split("T")[0],
  };

  persistProducts();

  return { data: products[index] };
}

axios.interceptors.request.use((config) => {
  const url = config.url || "";

  const isProductList = /\/products$/.test(url) && config.method === "get";

  const stockUpdateMatch = url.match(/\/products\/(\d+)\/stock/) && config.method === "patch";

  if (isProductList) {
    const params = new URLSearchParams(config.params || {});
    const result = handleGetProducts(params);

    config.adapter = () =>
      Promise.resolve({
        data:    result,
        status:  200,
        headers: {},
        config,
      });
  }

  if (stockUpdateMatch) {
    const id             = parseInt(url.match(/\/products\/(\d+)\/stock/)[1], 10);
    const body           = typeof config.data === "string"
      ? JSON.parse(config.data)
      : config.data || {};
    const stockQuantity  = body.stock_quantity;

    if (typeof stockQuantity !== "number" || stockQuantity < 0) {
      config.adapter = () =>
        Promise.reject({
          response: {
            data:   { message: "stock_quantity 0 veya daha büyük olmalıdır." },
            status: 422,
          },
        });
      return config;
    }

    const result = handleUpdateStock(id, stockQuantity);

    if (!result) {
      config.adapter = () =>
        Promise.reject({
          response: {
            data:   { message: "Ürün bulunamadı." },
            status: 404,
          },
        });
      return config;
    }

    config.adapter = () =>
      Promise.resolve({
        data:    result,
        status:  200,
        headers: {},
        config,
      });
  }

  return config;
});

const persisted = typeof localStorage !== "undefined" && localStorage.getItem(STORAGE_KEY);
console.info(
  `[MockServer] Aktif — /products istekleri yakalanıyor.${persisted ? " (localStorage'dan yüklendi)" : ""}`,
);
console.info("[MockServer] Sıfırlamak için: resetMockProducts()");
