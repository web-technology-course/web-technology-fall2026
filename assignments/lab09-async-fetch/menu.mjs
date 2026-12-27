// author: javeriashakeel01

// Lab 9. Fill in each function below. Follow Parts B and C of README.md.

// B1. Arrow function with template literal.
export const formatPrice = (price) => `Rs ${price}`;

// B2. Destructuring and formatPrice.
export const formatItem = (item) => {
  const { name, price } = item;
  return `${name} - ${formatPrice(price)}`;
};

// B3. Load menu using fetch and two awaits.
export async function loadMenu(url) {
  const response = await fetch(url);
  const items = await response.json();
  return items;
}

// B4. Return numbered menu lines.
export function renderMenu(items) {
  let text = "";

  for (let i = 0; i < items.length; i++) {
    text = text + `${i + 1}. ${formatItem(items[i])}\n`;
  }

  return text;
}

// C7. Wait for fetch and response.json().
export async function loadSpecial(url) {
  const response = await fetch(url);
  const special = await response.json();
  return special.name;
}

// C8. Load menu and handle errors.
export async function showMenu(url) {
  try {
    const items = await loadMenu(url);
    return renderMenu(items);
  } catch (error) {
    return "Sorry, the menu could not be loaded.";
  }
}
