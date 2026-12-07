//proxy
let user = {
    name: "John",
    age: 21
};
let proxy = new Proxy(user, {
    get(target, property) {
        console.log("Accessing:", property);
        return target[property];
    },
    set(target, property, value) {
        console.log("Changing:", property);
        target[property] = value;
        return true;
    }
});
console.log(proxy.name);
proxy.age = 22;
console.log(proxy.age);

//reflect

let user1 = {
    name: "John",
    age: 21
};
console.log(Reflect.get(user1, "name"));
Reflect.set(user1, "age", 22);
console.log(user1.age);
console.log(Reflect.has(user1, "name")); // true

//currying
function multiply(a) {
    return function (b) {
        return function (c) {
            return a * b * c;
        };
    };
}
console.log(multiply(2)(3)(4)); // 24

//generator

async function* generateNumbers() {
    yield 10;
    yield 20;
    yield 30;
}
async function display() {
    for await (let num of generateNumbers()) {
        console.log(num);
    }
}
display();

//promise
let list1 = [1, 2, 3, 4, 5];
let promise1 = new Promise((resolve, reject) => {
    let success = list1.find(num => num == 3);
    if (success) {
        resolve("id found");
    } else {
        reject("id not found");
    }});
promise.then(result=>{
    console.log(result);
}).catch(error=>{
    console.log(error);
})

//async await
async function fetchData() {
    try {
        let response = await list1.find(num=> num == 3);
        if (response) {
            console.log("id found");
        }
        else{
            throw new Error("id not found");
        }
    } catch (error) {
        console.log(error);
    }};
fetchData();

//callback
function fetchDataCallback(callback) {
    setTimeout(() => {
        let data = [1, 2, 3, 4, 5];
        callback(data);
    }, 1000);
}
fetchDataCallback((data) => {
    console.log("Data received", data);
});

//classes
class Animal {
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(this.name + " is eating");
    }
}
class Dog extends Animal {
    bark() {
        console.log(this.name + " is barking");
    }
}
let dog = new Dog("Tommy");
dog.eat();
dog.bark();

//getter & setter
class BankAccount {
    #balance = 1000;
    deposit(amount) {
        this.#balance += amount;
    }
    getBalance() {
        return this.#balance;
    }
}
let account = new BankAccount();
account.deposit(500);
console.log(account.getBalance()); // 1500

//prototype
function User2(name) {
    this.name = name;
}
User2.prototype.sayHi = function () {
    console.log("Hello " + this.name);
};
let user2 = new User2("John");
user2.sayHi();

//scheduling
setTimeout(() => {
    console.log("after 1 sec");
}, 1000);

setInterval(() => {
    console.log("every 2 sec");
}, 2000);

clearInterval(setInterval(() => {
    console.log("every 2 sec");
}, 2000));

//arrow func & bind
let user3 = {
    name: "John",
    sayHi() {
        let greet = () => {
            console.log(this.name);
        };
        greet();
    }
};
user3.sayHi(); 
let boundedFunc = user3.sayHi.bind(user3);

//array methods
let numbers = [1, 2, 3, 4, 5];
for (let num of numbers) {
    console.log(num);
}
let doubled = numbers.map(n => n * 2);
let even = numbers.filter(n => n % 2 === 0);
let result = numbers.find(n => n > 3);
let sum = numbers.reduce((total, n) => total + n, 0);
console.log(doubled);
console.log(even);
console.log(result);
console.log(sum);
