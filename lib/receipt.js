// Printable receipt lines for an order. Each line shows the product's display
// name padded to a fixed column, the quantity and the line total in dollars.
const NAME_COLUMN = 14;

function formatDollars(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

function receiptLine(item) {
  const label = item.name.padEnd(NAME_COLUMN);
  const priceInfo = item.price || item.salePrice;
  const lineCents = priceInfo.amount * item.quantity;
  return `${label} x${item.quantity}  ${formatDollars(lineCents)}`;
}

function receiptLines(items) {
  return items.map(receiptLine);
}

module.exports = { receiptLines, receiptLine, formatDollars };
