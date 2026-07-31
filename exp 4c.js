// Generic Variables
let productIds = [101, 102, 103];
let employeeNames = ["Arjun", "Meera", "Kiran"];
console.log("Product IDs:", productIds);
console.log("Employee Names:", employeeNames);
// Generic Class
class Inventory {
    item;
    constructor(item) {
        this.item = item;
    }
    getItem() {
        console.log("Getting Item...");
        return this.item;
    }
    updateItem(newItem) {
        this.item = newItem;
        console.log("Item Updated Successfully");
    }
}
const laptopStock = new Inventory(25);
console.log("Laptop Stock:", laptopStock.getItem());
laptopStock.updateItem(30);
console.log("Updated Stock:", laptopStock.getItem());
const department = new Inventory("Computer Science");
console.log("Department:", department.getItem());
const bookStore = new Inventory({
    title: "Learning TypeScript",
    pages: 420
});
console.log("Book:", bookStore.getItem());
// Generic Functions
function getLastElement(items) {
    return items[items.length - 1];
}
console.log(getLastElement([10, 20, 30, 40]));
console.log(getLastElement(["Red", "Blue", "Green"]));
function createPackage(item) {
    return {
        data: item,
        packedBy: "Warehouse-A"
    };
}
console.log(createPackage("Monitor"));
console.log(createPackage(999));
const mobile = {
    brand: "OnePlus",
    model: "12R"
};
console.log(createPackage(mobile));
function printName(value) {
    console.log("Name:", value.name);
}
const student = {
    name: "Akhil",
    age: 20
};
const employee = {
    name: "Sneha",
    city: "Hyderabad"
};
printName(student);
printName(employee);
function showPrice(product) {
    console.log("Price: ₹" + product.price);
}
const keyboard = {
    product: "Keyboard",
    price: 1200
};
const mouse = {
    product: "Mouse",
    price: 800,
    company: "Logitech"
};
showPrice(keyboard);
showPrice(mouse);
const lastNumber = getLastElement([5, 15, 25, 35]);
console.log("Last Number:", lastNumber);
const lastCity = getLastElement(["Delhi", "Mumbai", "Chennai"]);
console.log("Last City:", lastCity);
export {};
//# sourceMappingURL=exp%204c.js.map