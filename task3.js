function processCart() {
    let cart = [
        { product: "Laptop Stand", price: 1850, qty: 1 },
        { product: "Wireless Earbuds", price: 3400, qty: 2 },
        { product: "Backpack", price: 2150, qty: 1 }
    ];

    let totalBill = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    console.log(totalBill);

    let expensiveItem = cart.reduce((max, item) => item.price > max.price ? item : max, cart[0]);
    console.log(expensiveItem);

    let names = cart.map(item => item.product);
    console.log(names);
}
processCart();