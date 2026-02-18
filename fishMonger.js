const { boatInventory } = require("./fishingBoat.js")

/*
FISH_MONGER.md 
1. Import function from fishingBoat.js
2. Write a function named `mongerInventory` 
    a. Set chef's budget to const chefBudget = x.
    b. The function must generate an array of inventory for the chef to buy.
    c. The function must be able to sort the fish by price. (conditional for loop?)
    d. The Fish Monger will not buy from the boat (add to the Fish Monger's inventory) if the quantity of fish is less than 10 AND price is higher than $7.50/per fish `(quantity > 10 || price < 7.50) to return fish`. 
        1. Create `mongerPurchases = []`. (This is what the fish monger purchased from the fishing boat.)
        2. Create  `chefPurchases = []`. (This is what the chef purchases from the fish monger.)
        3. The first `for...` loop will iterate the boatInventory and push data into `mongerPurchases[]`.
        4. The 2nd `for...` loop (this is what the chef purchases from the monger) will iterate the `mongerPurchases[]` and if the fish price is <= x, push that fish into `chefPurchases[]`.
    e. Return `chefPurchases[]`. 
3. Export `chefPurchases[]`.
*/

const mongerInventory = (boatFish) => {
    const mongerPurchases = []
    const chefPurchases = []

    for(const mongerFish of boatFish) {
        if(mongerFish.amount > 10 && mongerFish.price < 7.50) {
            mongerPurchases.push(mongerFish) 
        }
    }

    for(const chefFish of mongerPurchases) {
        if(chefFish.price <= dailyPriceLimit) {
            chefPurchases.push(chefFish)
        }
    }

    return chefPurchases
} 

module.exports = { mongerInventory }