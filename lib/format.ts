export function formatPKR(amount: number): string {
  const formatted = new Intl.NumberFormat('en-PK').format(Math.round(amount));
  return `Rs ${formatted}`;
}
