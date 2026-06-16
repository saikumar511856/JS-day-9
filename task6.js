function placeOrder(customerName, ...items) {
    console.log("Customer Profile: " + customerName);
    console.log("Items Selected: " + items.join(" | "));
    console.log("Total Count Logged: " + items.length);
}

function triggerFoodOrder() {
    let name = prompt("Enter customer name:");
    let inputItems = prompt("Enter food items (comma separated):");
    let itemsArray = inputItems.split(",");
    
    placeOrder(name, ...itemsArray);
}
triggerFoodOrder();