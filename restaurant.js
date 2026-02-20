const { mongerInventory } = require("./fishMonger.js")

/*
1. Import mongerInventory from fishMonger.js.
2. Invoke the `mongerInventory` function and assign it to a variable.
3. Define a function for `fishMenu()`
4. `fishMenu()` has an parameter called `dailyPriceLimit` which represents the amount the chef is willing to spend on fish from the fish monger's inventory. 
....If the monger has any fish <= the daily price limit, the chef will buy 50% of that amount (existing inventory).
5. The `for...` loop (this is what the chef purchases from the monger) will iterate the `mongerPurchasedFish` and if the fish price is <= x, push that fish into the `chefPurchases[]` array.
*/
const mongerPurchasedFish = mongerInventory()
// Chef is now buying from the monger's purchase (which has been filtered down already)

const fishMenu = (dailyPriceLimit) => {
    let chefPurchases = []

    for (let chefFish of mongerPurchasedFish) {
        if(chefFish.price <= dailyPriceLimit) {
           chefFish.amount = chefFish.amount * .5
           chefPurchases.push(chefFish)
        }
        
    }
    const html = chefPurchases.map(fish => `
            <h2>${fish.species}</h2>
            <section class="menu__item">${fish.species} Soup</section>
            <section class="menu__item"></section>${fish.species} Sandwich</section>
            <section class="menu__item">Grilled ${fish.species}</section>`).join("")

    console.log(`
    <h1>Menu</h1>
    <article class="menu">
    ${html}
    </article>
    `)

}

/* 
const html = chefPurchases.map(fish => '
        <section class="menu__item">${fish.species} Soup</section>
        <section class="menu__item">${fish.species} Sandwich</section>
        <section class="menu__item">Grilled ${fish.species}</section>').join("")

console.log(`
  <h1>Menu</h1>
  <article class="menu">
    ${html}
  </article>
`)

before .map array -

    let html = ""
    
    for (const fish of chefPurchases) {
    html += `<h2>${fish.species}</h2>
        <section class="menu__item">${fish.species} Soup</section>
        <section class="menu__item">${fish.species} Sandwich</section>
        <section class="menu__item">Grilled ${fish.species}</section>
`
    }   
    console.log(`
    <h1>Menu</h1>
    <article class="menu">
    ${html}
    </article>`)
*/

module.exports = { fishMenu }
