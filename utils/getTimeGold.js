export function getDateTime() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

let goldPrice = 6200;  

export function updateGoldPrice() {
  // normal small movement (± 5 to 50)
  const smallMove = (Math.random() * 45 + 5) * (Math.random() < 0.5 ? -1 : 1);

  // occasional large move (5% chance)
  const bigMove = Math.random() < 0.05 
    ? (Math.random() * 150 + 50) * (Math.random() < 0.5 ? -1 : 1)
    : 0;

  goldPrice += smallMove + bigMove;

  // prevent negative price
  if (goldPrice < 0) goldPrice = 100;

  // round to 2 decimals
  goldPrice = Number(goldPrice.toFixed(2));

  return goldPrice;
}