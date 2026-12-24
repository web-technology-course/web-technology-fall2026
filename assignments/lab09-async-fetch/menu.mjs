
// author: SherAli45

// B1. Format price
export const formatPrice = (price) => {
  return `Rs ${price}`;
};

// B2. Format one menu item
export const formatItem = (item) => {
  const { name, price } = item;
  return `${name} - ${formatPrice(price)}`;
};

// B3. Load menu using fetch
export async function loadMenu(url) {
  const response = await fetch(url);
  const items = await response.json();
  return items;
}

// B4. Render menu
export function renderMenu(items) {
  let text = "";

  for (let i = 0; i < items.length; i++) {
    text += `${i + 1}. ${formatItem(items[i])}\n`;
  }

  return text;
}

// C7. Load today's special
export async function loadSpecial(url) {
  const response = await fetch(url);
  const special = await response.json();
  return special.name;
}

// C8. Show menu with error handling
export async function showMenu(url) {
  try {
    const items = await loadMenu(url);
    return renderMenu(items);
  } catch (error) {
    return "Sorry, the menu could not be loaded.";
  }
}
