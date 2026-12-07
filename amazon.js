
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
function ask(question) {
    return new Promise(resolve => rl.question(question, resolve));
}
const products = [
    { id: 1, name: "Laptop", price: 55000, stock: 5 },
    { id: 2, name: "Headphones", price: 2000, stock: 10 },
    { id: 3, name: "Keyboard", price: 1500, stock: 8 },
    { id: 4, name: "Mouse", price: 800, stock: 15 },
    { id: 5, name: "Monitor", price: 12000, stock: 4 }
];
let users = [];
let currentUser = null;
let carts = {};
let orders = [];

async function signup() {
    console.log("\n--SIGNUP--");
    const name = await ask("Enter name: ");
    const email = await ask("Enter email: ");
    const password = await ask("Enter password: ");
    if (!name || !email || !password) {
        console.log("All fields are required!");
        return;
    }
    if (password.length < 6) {
        console.log("Password must contain at least 6 characters.");
        return;
    }
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
        console.log("Email already registered!");
        return;
    }
    const user = {
        id: users.length + 1,
        name,
        email,
        password
    };
    users.push(user);
    carts[user.id] = [];
    console.log("Signup successful!");
}

async function login() {
    console.log("\n--LOGIN--");
    const email = await ask("Enter email: ");
    const password = await ask("Enter password: ");
    const user = users.find(user => user.email === email && user.password === password);
    if (user) {
        currentUser = user;
        console.log(`Welcome, ${user.name}!`);
    } else {
        console.log("Invalid email or password!");
    }
}

function showProducts() {
    console.log("\n--PRODUCTS--");
    products.forEach(product => {
        console.log(`${product.id}. ${product.name} | Price: Rs.${product.price} | Stock: ${product.stock}`);
    });
}

async function addToCart() {
    if (!currentUser) {
        console.log("Please login first!");
        return;
    }
    showProducts();
    const id = Number(await ask("\nEnter product ID: "));
    const quantity = Number(await ask("Enter quantity: "));
    const product = products.find(product => product.id === id);
    if (!product) {
        console.log("Product not found!");
        return;
    }
    if (!Number.isInteger(quantity) || quantity <= 0) {
        console.log("Enter a valid quantity!");
        return;
    }
    if (quantity > product.stock) {
        console.log("Insufficient stock!");
        return;
    }
    const cart = carts[currentUser.id];
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity
        });
    }
    product.stock -= quantity;
    console.log("Product added to cart!");
}

function showCart() {
    if (!currentUser) {
        console.log("Please login first!");
        return;
    }
    const cart = carts[currentUser.id];
    console.log("\n===== YOUR CART =====");
    if (cart.length === 0) {
        console.log("Your cart is empty!");
        return;
    }
    cart.forEach(item => {
        console.log(`${item.name} | Rs.${item.price} x ${item.quantity} = Rs.${item.price * item.quantity}`);
    });
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    console.log(`Total: Rs.${total}`);
}

async function removeFromCart() {
    if (!currentUser) {
        console.log("Please login first!");
        return;
    }
    const cart = carts[currentUser.id];
    if (cart.length === 0) {
        console.log("Your cart is empty!");
        return;
    }
    console.log("\n===== YOUR CART =====");
    cart.forEach(item => {
        console.log(`ID: ${item.id} | ${item.name} | Rs.${item.price} | Quantity: ${item.quantity}`);
    });
    const id = Number(await ask("\nEnter product ID to remove: "));
    const index = cart.findIndex(item => item.id === id);
    if (index === -1) {
        console.log("Product not found in cart!");
        return;
    }
    const removedItem = cart[index];
    const product = products.find(product => product.id === removedItem.id);
    product.stock += removedItem.quantity;
    cart.splice(index, 1);
    console.log(`${removedItem.name} removed from cart!`);
}

async function checkout() {
    if (!currentUser) {
        console.log("Please login first!");
        return;
    }
    const cart = carts[currentUser.id];
    if (cart.length === 0) {
        console.log("Your cart is empty!");
        return;
    }
    showCart();
    console.log("\n---PAYMENT---");
    console.log("1. UPI");
    console.log("2. Credit/Debit Card");
    console.log("3. Cash on Delivery");
    const choice = await ask("Select payment method: ");
    const paymentMethods = {
        "1": "UPI",
        "2": "Credit/Debit Card",
        "3": "Cash on Delivery"
    };
    const paymentMethod = paymentMethods[choice];
    if (!paymentMethod) {
        console.log("Invalid payment method!");
        return;
    }
    const confirm = await ask("Confirm order? (yes/no): ");
    if (confirm.toLowerCase() !== "yes") {
        console.log("Order cancelled!");
        return;
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = {
        id: Date.now(),
        userId: currentUser.id,
        items: cart.map(item => ({ ...item })),
        total,
        paymentMethod
    };
    orders.push(order);
    carts[currentUser.id] = [];
    console.log("\nOrder placed successfully!");
    console.log(`Order ID: ${order.id}`);
    console.log(`Total Amount: Rs.${total}`);
    console.log(`Payment Method: ${paymentMethod}`);
}

async function userMenu() {
    while (currentUser) {
        console.log("\n---AMAZON MINI---");
        console.log("1. View Products");
        console.log("2. Add to Cart");
        console.log("3. View Cart");
        console.log("4. Remove from Cart");
        console.log("5. Checkout");
        console.log("6. Logout");
        const choice = await ask("Enter your choice: ");
        switch (choice) {
            case "1":
                showProducts();
                break;
            case "2":
                await addToCart();
                break;
            case "3":
                showCart();
                break;
            case "4":
                await removeFromCart();
                break;
            case "5":
                await checkout();
                break;
            case "6":
                currentUser = null;
                console.log("Logged out successfully!");
                break;
            default:
                console.log("Invalid choice!");
        }
    }
}

async function main() {
    while (true) {
        console.log("\n---WELCOME TO AMAZON MINI---");
        console.log("1. Signup");
        console.log("2. Login");
        console.log("3. Exit");
        const choice = await ask("Enter your choice: ");
        switch (choice) {
            case "1":
                await signup();
                break;
            case "2":
                await login();
                if (currentUser) await userMenu();
                break;
            case "3":
                console.log("Thank you for using Amazon Mini!");
                rl.close();
                return;
            default:
                console.log("Invalid choice!");
        }
    }
}
main();
