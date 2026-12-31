// author: kaleemyashfa74-oss

// Lab 9. Fill in each function below. Follow Parts B and C of README.md.

// B1. An arrow function.
export const formatPrice = (price) => `Rs ${price}`;

// B2. Format one menu item using destructuring.
export const formatItem = (item) => {
  const { name, price } = item;
  return `${name} - ${formatPrice(price)}`;
};

// B3. Load menu from the given URL.
export async function loadMenu(url) {
  const response = await fetch(url);
  const items = await response.json();
  return items;
}

// B4. Render menu as numbered lines.
export function renderMenu(items) {
  let text = "";

  for (let i = 0; i < items.length; i++) {
    text += `${i + 1}. ${formatItem(items[i])}\n`;
  }

  return text;
}

// C7. Wait for fetch and JSON response.
export async function loadSpecial(url) {
  const response = await fetch(url);
  const special = await response.json();
  return special.name;
}

// C8. Load and render menu, with error handling.
export async function showMenu(url) {
  try {
    const items = await loadMenu(url);
    return renderMenu(items);
  } catch (error) {
    return "Sorry, the menu could not be loaded.";
  }
}
