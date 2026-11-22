
let products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 50000, stock: 4 },
    { id: 2, name: "Mobile", category: "Electronics", price: 20000, stock: 12 },
    { id: 3, name: "Chair", category: "Furniture", price: 3000, stock: 3 },
    { id: 4, name: "Table", category: "Furniture", price: 7000, stock: 8 },
    { id: 5, name: "Pen", category: "Stationery", price: 20, stock: 25 }
];

function getLowStockProducts() {
    return products.filter(p => p.stock < 5);
}

function sortProductsByPrice() {
    return [...products].sort((a, b) => a.price - b.price);
}

function calculateTotalInventoryValue() {
    return products.reduce((total, p) => total + p.price * p.stock, 0);
}

function groupByCategory() {
    return products.reduce((groups, p) => {
        if (!groups[p.category]) {
            groups[p.category] = [];
        }

        groups[p.category].push(p);
        return groups;
    }, {});
}

console.log(getLowStockProducts());
console.log(sortProductsByPrice());
console.log(calculateTotalInventoryValue());
console.log(groupByCategory());
