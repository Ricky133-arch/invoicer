export const APP_NAME = 'Invoicer'; // rename to your brand

export const naira = (n) =>
  '₦' +
  Number(n || 0).toLocaleString('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export function totals(items, taxRate) {
  const subtotal = (items || []).reduce(
    (s, i) => s + Number(i.qty) * Number(i.price),
    0
  );
  const tax = (subtotal * (Number(taxRate) || 0)) / 100;
  return { subtotal, tax, total: subtotal + tax };
}