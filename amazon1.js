const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
function ask(question){
    return new Promise((resolve) => {
        rl.question(question,resolve);
    });
};

const products = [
    { id: 1, name: "Laptop", price: 55000, stock: 5 },
    { id: 2, name: "Headphones", price: 2000, stock: 10 },
    { id: 3, name: "Keyboard", price: 1500, stock: 8 },
    { id: 4, name: "Mouse", price: 800, stock: 15 },
    { id: 5, name: "Monitor", price: 12000, stock: 4 }
];
let users=[];
let currentUser=null;
let carts={};
let orders=[];
async function signup(){
    console.log("\n--SIGNUP--");
    const name = await ask("Enter name");
    const email = await ask("Enter email");
    const password =await ask("Enter password");
    if (!name || !email || !password){
        console.log("All fields are required!");
        return;
    }
    if (password.length<6){
        console.log("Password must contain at least 6 characters.");
        return;
    }
    const existingUser = users.find(user=>user.email===email);
    if(existingUser){
        console.log("Email already registered!");
    }
    const user = {
        id: users.length+1,
        name: name,
        email :email,
        password: password
}
users.push(user);
carts[user.id]=[];
console.log("Signup successful! You can now login.");
}

async function login(){
    console.log("\n--LOGIN--");
    const email = await ask("Enter email");
    const password = await ask("Enter password");
    const user = users.find(user=>user.email===email && user.password===password);
    if(!user){
        console.log("Invalid email or password.");
        return;
    }
    currentUser = user;
    console.log("Login successful!");
    console.log(`welcome ${currentUser.name}`);
}

async function logout(){
    currentUser = null;
    console.log("Logged out successfully!");
}


function showProducts(){
    console.log("\n--PRODUCTS--");
    products.forEach(product=>{
        console.log(`ID: ${product.id}, Name: ${product.name}, Price: ${product.price}, Stock: ${product.stock}`);
    });
}
async function addToCart(){
    if(!currentUser){
        console.log("Please login to add products to cart.");
        return;
    }
    const productId = parseInt(await ask("Enter product ID to add to cart: "));
    const product = products.find(p=>p.id === productId);
    const quantity = parseInt(await ask("Enter quantity: "));
    if(!product){
        console.log("Invalid product ID.");
        return;
    }
    if(quantity > product.stock || quantity <= 0){
        console.log("Not enough stock available.");
        return;
    }

    const cart = carts[currentUser.id];
    const existingcartitem = cart.find(item=>item.product.id === productId);
    if(existingcartitem){
        existingcartitem.quantity += quantity;
    }else{
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity
        });
    }
    product.stock -= quantity;

    console.log("Product added to cart!");
    
}

function showCart(){
    const cart = carts[currentUser.id];
    if(cart.length === 0){
        console.log("Your cart is empty.");
    } else {
        console.log("\n--CART--");
        cart.forEach(item => {
            console.log(`ID: ${item.id}, Name: ${item.name}, Price: ${item.price}, Quantity: ${item.quantity}`);
        });
        const total = cart.reduce((sum,item)=>sum + item.price * item.quantity,0);
        console.log(`Total: ${total}`);

    }
}

async function removefromCart(){
    const cart = carts[currentUser.id];
    if(cart.length === 0){
        console.log("Your cart is empty.");
        return;
    }
    const productId = parseInt(await ask("Enter product ID to remove from cart: "));
    const index = cart.findIndex(item => item.id === productId);
    if(index === -1){
        console.log("Product not found in cart.");
        return;
    }
    const item = cart[index];
    products.find(p => p.id === item.id).stock += item.quantity;
    cart.splice(index, 1);
    console.log("Product removed from cart.");
}

async function checkout(){
    const cart = carts[currentUser.id];
    if (cart.length === 0){
        console.log("Your cart is empty.");
        return;
    }
    paymentMethods = {
        1: "UPI",
        2: "Credit/Debit Card",
        3: "Cash on Delivery"
    };
    
    console.log("\n--PAYMENT METHODS--");
    console.log("1. UPI");
    console.log("2. Credit/Debit Card");
    console.log("3. Cash on Delivery");
    const choice = parseInt(await ask("Choose payment method: "));
    const paymentMethod = paymentMethods[choice];
    if(!paymentMethod){
        console.log("Invalid payment method.");
        return;
    }
    const confirm = await ask(`Confirm payment of Rs.${cart.reduce((sum,item)=>sum + item.price * item.quantity,0)} using ${paymentMethod}? (yes/no): `);
    if(confirm.toLowerCase() === "yes"){
        orders.push({
            date: new Date.now(),
            userId: currentUser.id,
            items: [...cart],
            total: cart.reduce((sum,item)=>sum + item.price * item.quantity,0),
            paymentMethod: paymentMethod
        });
        carts[currentUser.id] = [];
        console.log("Order placed successfully!");
    } else {
        console.log("Payment cancelled.");
    }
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

async function main(){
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
                if (currentUser) {
                    await userMenu();
                }
                break;
            case "3":
                console.log("Exiting...");
                rl.close();
                process.exit(0);
                break;
            default:
                console.log("Invalid choice!");
        }

}}
main();