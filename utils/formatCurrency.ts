/**
 * Format angka menjadi format Rupiah, misal 35000 -> "Rp 35.000"
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}
