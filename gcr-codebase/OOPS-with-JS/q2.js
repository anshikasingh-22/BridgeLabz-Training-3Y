
let menu = [
    { name: "Pizza", price: 250 },
    { name: "Burger", price: 120 },
    { name: "Pasta", price: 180 }
];

function calculateBill(orderItems) {
    let prices = orderItems.map(name => {
        let item = menu.find(i => i.name === name);

        if (!item) {
            throw new Error(name + " is not available");
        }

        return item.price;
    });

    return prices.reduce((total, price) => total + price, 0);
}

try {
    console.log("Total Bill:", calculateBill(["Pizza", "Burger"]));
} catch (error) {
    console.log(error.message);
}

try {
    console.log("Total Bill:", calculateBill(["Pizza", "Sushi"]));
} catch (error) {
    console.log(error.message);
}
