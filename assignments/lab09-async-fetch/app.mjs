
// Lab 9. Run everything with: node app.mjs
// This is an ES module (the file ends in .mjs), so it uses import.

// B5. Import ES module and CommonJS file
import { loadMenu, renderMenu, loadSpecial, showMenu } from "./menu.mjs";
import kitchen from "./kitchen.cjs";

const { openKitchen } = kitchen;

// Open the pretend kitchen
const { url, close } = await openKitchen();
console.log("Kitchen open at " + url);

// Part B: load the menu and print it
const items = await loadMenu(url + "/menu");
console.log(renderMenu(items));

// Part C: today's special and safe menu loading
const special = await loadSpecial(url + "/special");
console.log("Today's special: " + special);
console.log(await showMenu(url + "/menu"));
console.log(await showMenu(url + "/closed"));

close();
