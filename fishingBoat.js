const { database } = require("./database.js")

/* 
1. Create a database
2. Write a function to see today's catch (todaysCatch). 
    - This function must be defined as the value of a variable named boatInventory.
    - The array of fish objects (fishArray) will be the return value when the function is invoked.
    - The array of fish must not be included in the scope of the function, but rather in scope of the module.
*/

const fishArray = []

const todaysCatch = (boatCatch) => {
    for (const fishies of boatCatch) {
        fishArray.push(fishies)
    }

    return fishArray 
}

const boatInventory = todaysCatch(database.fish)


module.exports = { boatInventory }