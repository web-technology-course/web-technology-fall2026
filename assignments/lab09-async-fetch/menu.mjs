// author: khalilahmad214968-jpg

// B1. An arrow function. formatPrice(50) gives back "Rs 50".
export const formatPrice = (price) => `Rs ${price}`;

// B2. formatItem({ name: "Chai", price: 50 }) gives back "Chai - Rs 50".
export const formatItem = (item) => {
  const { name, price } = item;
  return `${name} - ${formatPrice(price)}`;
};

// B3. loadMenu(url) asks the kitchen at url for the menu.
export async function loadMenu(url) {
  const response = await fetch(url);
  const items = await response.json();
  return items;
}

// B4. renderMenu(items) gives back ONE piece of text with numbered lines.
export function renderMenu(items) {
  let text = "";
  for (let i = 0; i < items.length; i++) {
    text = text + `${i + 1}. ${formatItem(items[i])}\n`;
  }
  return text;
}

// C7. Fixed loadSpecial with awaits.
export async function loadSpecial(url) {
  const response = await fetch(url);
  const special = await response.json();
  return special.name;
}

// C8. showMenu(url) loads the menu safely with try/catch.
export async function showMenu(url) {
  try {
    const items = await loadMenu(url);
    return renderMenu(items);
  } catch (error) {
    return "Sorry, the menu could not be loaded.";
  }
}