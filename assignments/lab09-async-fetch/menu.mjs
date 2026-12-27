// author: MahnoorRashid14

// B1. Arrow function
export const formatPrice = (price) => `Rs ${price}`;

// B2. Destructuring + formatPrice
export const formatItem = (item) => {
  const { name, price } = item;
  return `${name} - ${formatPrice(price)}`;
};

// B3. Two awaits
export async function loadMenu(url) {
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

// B4. For loop + numbered lines
export function renderMenu(items) {
  let text = "";
  for (let i = 0; i < items.length; i++) {
    text += `${i + 1}. ${formatItem(items[i])}\n`;
  }
  return text;
}

// C7. Fixed - await lagaya
export async function loadSpecial(url) {
  const response = await fetch(url);
  const special = await response.json();
  return special.name;
}

// C8. Try / catch
export async function showMenu(url) {
  try {
    const items = await loadMenu(url);
    return renderMenu(items);
  } catch {
    return "Sorry, the menu could not be loaded.";
  }
}