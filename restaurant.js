const { boatInventory } = require("./fishingBoat.js")
const { mongerInventory } = require("./fishMonger.js")

/*
1. Import mongerInventory from fishMonger.js.
2. Invoke the `mongerInventory` function and assign it to a variable.
3. Define a function for `fishMenu()`
4. `fishMenu()` has an parameter called `price`



*/
const purchasedFish = mongerInventory(boatInventory)

const fishMenu = (price) => {

}


fishMenu(purchasedFish.price)

module.exports = { fishMenu }