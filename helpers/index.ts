export function formatCurrency(amount:number){

    return new Intl.NumberFormat('es-ES', {style:'currency', currency:'EUR'}).format(amount)
}
export function formatDate(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return 'Fecha no disponible';
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}
