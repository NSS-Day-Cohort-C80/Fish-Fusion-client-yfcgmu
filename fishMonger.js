/*
FISH_MONGER.md 
1. Import function from fishingBoat.js
2. Write a function named `mongerInventory` 
    a. These are the Fish Monger's constraints.
    b. The function must generate an array of inventory for the chef to buy.
    c. The function must be able to sort the fish by price. (conditional for loop?)
    d. The Fish Monger will not buy from the boat (add to the Fish Monger's inventory) if the quantity of fish is less than 10 (x < 10). The Fish Monger will not buy fish that are priced higher than $7.50/per fish. 
    e. Return the quantity of the monger's inventory after the output of the purchase of fish from the fishing boat. The fish will have a new cost assigned before the chef's purchase.
    f. This return value is what the chef will purchase from.
3. Assign mongerInventory return value to a variable.
4. Determine the chef's budget per fish.
5. Write a function named `chefInventory`
    a. These are the chef's constraints.
    b. This function must iterate the fishmonger's inventory (an array) and only purchase fish within the chef's budget. (conditional for loop?)
    c. Return the final array of fish that the chef will use in the restaurant.
*/
