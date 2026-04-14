//1. Student Result System .....................
let student = { name: "Ali", marks: 60 };

if (student.marks >= 50) {
  console.log("1.", student.name + " is Pass");
} else {
  console.log("1.", student.name + " is Fail");
}


//  2. Online Store Cart Total.......................
let prices = [100, 200, 300];
let total = 0;

for (let i = 0; i < prices.length; i++) {
  total += prices[i];
}

console.log("2. Total Bill:", total);


// 3. Login System ...................
let email = "test@gmail.com";
let password = "12345";

if (email === "test@gmail.com" && password === "12345") {
  console.log("3. Login Successful");
} else {
  console.log("3. Invalid Login");
}


// 4. Product Stock Checker ...............
let products = [
  { name: "Shoes", stock: 5 },
  { name: "Bag", stock: 0 },
  { name: "Watch", stock: 2 }
];

products.forEach(p => {
  if (p.stock > 0) {
    console.log("4.", p.name + " Available");
  } else {
    console.log("4.", p.name + " Out of Stock");
  }
});


// 5. User Search Feature =================
let users = ["Ali", "Sara", "Ahmed"];
let search = "Sara";

if (users.includes(search)) {
  console.log("5. User Found");
} else {
  console.log("5. User Not Found");
}


//6. Discount System 
let isMember = true;
let price = 1000;

if (isMember) {
  price *= 0.9;
}

console.log("6. Final Price:", price);


// 7. User Constructor
function User(name, age) {
  this.name = name;
  this.age = age;
}

let user1 = new User("Ali", 20);
let user2 = new User("Sara", 22);

console.log("7.", user1, user2);


//  8. Bank Account System 
function BankAccount(balance) {
  this.balance = balance;

  this.deposit = function(amount) {
    this.balance += amount;
  };

  this.withdraw = function(amount) {
    this.balance -= amount;
  };
}

let acc = new BankAccount(1000);
acc.deposit(500);
acc.withdraw(200);

console.log("8. Balance:", acc.balance);


//  9. Car Showroom System 
let cars = [
  { name: "Civic", available: true },
  { name: "Corolla", available: false }
];

cars.forEach(car => {
  if (car.available) {
    console.log("9.", car.name);
  }
});


// 10. Dress Up Game Logic
let character = {
  dress: "Casual"
};

function changeDress(newDress) {
  character.dress = newDress;
}

changeDress("Formal");

console.log("10. Dress:", character.dress);


//11. To-Do App Logic 
let tasks = ["Task1", "Task2"];

tasks.push("Task3"); // add
tasks.splice(1, 1);  // delete

console.log("11. Tasks:", tasks);


// 12. Student Management System
let students = [
  { name: "Ali", marks: 60 },
  { name: "Sara", marks: 90 },
  { name: "Ahmed", marks: 40 }
];

// topper
let topper = students[0];
students.forEach(s => {
  if (s.marks > topper.marks) {
    topper = s;
  }
});

console.log("12. Topper:", topper.name);

// fail list
students.forEach(s => {
  if (s.marks < 50) {
    console.log("12. Fail:", s.name);
  }
});


// 13. Sho
let cart = [
  { name: "Item1", price: 100, qty: 2 },
  { name: "Item2", price: 200, qty: 1 }
];

let totalCart = 0;

cart.forEach(item => {
  totalCart += item.price * item.qty;
});

console.log("13. Cart Total:", totalCart);


// 14. Movie Recommendation
let movies = [
  { name: "Movie1", rating: 4 },
  { name: "Movie2", rating: 2 }
];

movies.forEach(m => {
  if (m.rating > 3) {
    console.log("14.", m.name);
  }
});


// 15. Attendance System
let attendance = [true, false, true, true];

let present = 0;

attendance.forEach(a => {
  if (a) present++;
});

console.log("15. Present Students:", present);