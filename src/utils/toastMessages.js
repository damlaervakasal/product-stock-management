export function formatStockUpdateToast(product) {
  if (!product?.name || !product?.sku) {
    return 'Stock updated successfully.'
  }
  return `${product.name} - ${product.sku} updated successfully.`
}
