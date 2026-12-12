
// Lab 9. Run everything with: node app.mjs

// B5. Import ES module and CommonJS module
import { loadMenu, renderMenu, loadSpecial, showMenu } from "./menu.mjs";
import kitchen from "./kitchen.cjs";

const { openKitchen } = kitchen;

// Open the pretend kitchen
const { url, close } = await openKitchen();
console.log("Kitchen open at " + url);

// Part B: Load and print menu
const items = await loadMenu(url + "/menu");
console.log(renderMenu(items));

// Part C: Special and error handling
const special = await loadSpecial(url + "/special");
console.log("Today's special: " + special);

console.log(await showMenu(url + "/menu"));
console.log(await showMenu(url + "/closed"));

close();
