const { boatInventory } = require("./fishingBoat.js")

/* 
FISH_MONGER.md 
1. Import function from fishingBoat.js
2. Write a function named `mongerInventory` 
    a. The function must generate an array of inventory for the chef to buy.
    b. The function must be able to filter the fish by price. (conditional for loop?)
    c. if the quantity of fish on the boat is greater than 10 
      ....AND price is less than $7.50/per fish
     ....Then add 10 of that fish to the Fish Monger's inventory (push an object for that species, but with amount of 10)
     ....Set the mongerFish.amount to 10 to show how many of each fish were purchased from the boat.
    d. Return mongerPurchases array [].
    e. export the mongerInventory function. 
*/


const mongerInventory = () => {
    const mongerPurchases = []
    // Monger buying from the boat's full inventory
    for(const mongerFish of boatInventory) {
        if(mongerFish.amount >= 10 && mongerFish.price <= 7.50) {
            mongerFish.amount = 10
            mongerPurchases.push(mongerFish) 
        }
    }
    return mongerPurchases
} 

module.exports = { mongerInventory }