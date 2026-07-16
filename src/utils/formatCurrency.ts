export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: 2,
    currency: 'MXN',
    style: 'currency',
  }).format(value);
}
