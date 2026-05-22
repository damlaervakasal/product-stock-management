import axios from 'axios'
import { PRODUCT_STATUS } from '../constants/product'

const BASE_URL = '/api'

function mapApiProduct(raw) {
  return {
    id: raw.id,
    name: raw.name,
    sku: raw.sku,
    price: raw.price,
    stockQuantity: raw.stock_quantity,
    status: raw.is_active ? PRODUCT_STATUS.ACTIVE : PRODUCT_STATUS.INACTIVE,
    lastUpdated: raw.updated_at,
  }
}

function mapMetaStats(raw) {
  if (!raw) return null
  return {
    totalProducts: raw.total_products ?? 0,
    activeProducts: raw.active_products ?? 0,
    outOfStock: raw.out_of_stock ?? 0,
    lowStock: raw.low_stock ?? 0,
  }
}

function toApiError(err) {
  const message = err.response?.data?.message
  if (message) return new Error(message)
  return err
}

export function getProducts(params = {}) {
  return axios
    .get(`${BASE_URL}/products`, { params })
    .then((res) => res.data)
}

export async function fetchProducts(
  { page, pageSize, search, status, stock },
  signal,
) {
  const params = {
    page,
    per_page: pageSize,
  }
  if (search) params.search = search
  if (status) params.status = status
  if (stock) params.stock_status = stock

  const requestConfig = { signal }

  const { data: response } = await axios.get(`${BASE_URL}/products`, {
    params,
    ...requestConfig,
  })

  const { data, meta } = response

  return {
    items: data.map(mapApiProduct),
    total: meta.total,
    totalPages: meta.last_page,
    page: meta.current_page,
    stats: mapMetaStats(meta.stats),
  }
}

export async function searchProductMatches(query, signal, limit = 12) {
  const q = query.trim()
  if (!q) return []

  const { data } = await axios.get(`${BASE_URL}/products`, {
    params: { search: q, page: 1, per_page: limit },
    signal,
  })

  return data.data.map(mapApiProduct)
}

export function updateStock(id, stockQuantity) {
  return axios
    .patch(`${BASE_URL}/products/${id}/stock`, {
      stock_quantity: stockQuantity,
    })
    .then((res) => res.data)
}

export async function updateProductStock(id, stockQuantity, signal) {
  try {
    const res = await axios.patch(
      `${BASE_URL}/products/${id}/stock`,
      { stock_quantity: stockQuantity },
      { signal },
    )
    return mapApiProduct(res.data.data)
  } catch (err) {
    throw toApiError(err)
  }
}
