// Task 1: Traffic Signal Management
 
let signal = "red"; // Change to red, yellow, or green
 
switch (signal.toLowerCase()) {
    case "red":
        console.log("Stop");
        break;
 
    case "yellow":
        console.log("Get Ready");
        break;
 
    case "green":
        console.log("Go");
        break;
 
    default:
        console.log("Invalid Signal Color");
}
 
 
// Output
 
//  Input: `"red"` → `Stop`
//  Input: `"yellow"` → `Get Ready`
//  Input: `"green"` → `Go`
//  Input: `"blue"` → `Invalid Signal Color`
 
// Task 2: Employee Attendance Report
 
for (let i = 1; i <= 30; i++) {
    console.log("Employee " + i + " Present");
}
 
// output
 
// Employee 1 Present
// Employee 2 Present
// Employee 3 Present
// Employee 30 Present
 
// Task 3: ATM Cash Withdrawal
 
let balance = 10000;
 
while (balance > 0) {
    balance = balance - 500;
    console.log("Remaining Balance: ₹" + balance);
}
 
// Output
 
// Remaining Balance: ₹9500
// Remaining Balance: ₹9000
// Remaining Balance: ₹8500
// ...
// Remaining Balance: ₹500
// Remaining Balance: ₹0
 
// Task 4: College Admission Eligibility
 
let age = 19;
let percentage = 75;
let entranceExamPassed = true;
 
if (age >= 18) {
    if (percentage >= 70) {
        if (entranceExamPassed) {
            console.log("Admission Approved");
        } else {
            console.log("Admission Rejected: Entrance Exam Not Passed");
        }
    } else {
        console.log("Admission Rejected: Percentage Below 70");
    }
} else {
    console.log("Admission Rejected: Age Below 18");
}
 
// Output
 
// Age = 17
// → Admission Rejected: Age Below 18
// Age = 18, Percentage = 65
// → Admission Rejected: Percentage Below 70
// Age = 18, Percentage = 75, Entrance Exam Passed = false
// → Admission Rejected: Entrance Exam Not Passed
// Age = 19, Percentage = 75, Entrance Exam Passed = true
// → Admission Approved
 
// Task 5: Food Delivery Status
 
function deliveryStatus(customerName, foodItem, deliveryAddress) {
    console.log("Delivery Confirmation");
    console.log("Customer Name: " + customerName);
    console.log("Food Item: " + foodItem);
    console.log("Delivery Address: " + deliveryAddress);
    console.log(foodItem + " has been successfully delivered to " + customerName + ".");
}
 
// Function Call
deliveryStatus("Chandramohan", "Pizza", "Chennai");
 
// Output
 
// Delivery Confirmation
// Customer Name: Chandramohan
// Food Item: Pizza
// Delivery Address: Chennai
// Pizza has been successfully delivered to Chandramohan.
 
// Task 6: Salary Processing System
 
function calculateSalary(basicSalary, allowance) {
    return basicSalary + allowance;
}
 
function calculateBonus(salary) {
    return salary * 0.10; // 10% bonus
}
 
// Get salary from calculateSalary()
let salary = calculateSalary(30000, 5000);
 
// Pass returned salary into calculateBonus()
let bonus = calculateBonus(salary);
 
console.log("Salary: ₹" + salary);
console.log("Bonus: ₹" + bonus);
console.log("Total Amount: ₹" + (salary + bonus));
 
// Output
 
// Salary: ₹35000
// Bonus: ₹3500
// Total Amount: ₹38500
 
// Task 7: E-commerce Discount Engine
 
function generateInvoice(finalAmount) {
    console.log("Invoice Generated");
    console.log("Final Amount: ₹" + finalAmount);
}
 
function applyDiscount(amount, callback) {
    let discount = amount * 0.10; // 10% discount
    let finalAmount = amount - discount;
 
    console.log("Original Amount: ₹" + amount);
    console.log("Discount Applied: ₹" + discount);
 
    // Execute callback after discount calculation
    callback(finalAmount);
}
 
// Function Call
applyDiscount(5000, generateInvoice);
 
// Output
 
// Original Amount: ₹5000
// Discount Applied: ₹500
// Invoice Generated
// Final Amount: ₹4500
 
// Task 8: Promotional Offers
// Generator Function
 
function* promotionalOffers() {
    yield "10% OFF";
    yield "20% OFF";
    yield "Free Delivery";
    yield "Buy 1 Get 1";
}
 
const offers = promotionalOffers();
 
console.log(offers.next().value); // 10% OFF
console.log(offers.next().value); // 20% OFF
console.log(offers.next().value); // Free Delivery
console.log(offers.next().value); // Buy 1 Get 1
 
// Output
 
// 10% OFF
// 20% OFF
// Free Delivery
// Buy 1 Get 1
 
// Task 9: Student Database Merge
// Using Spread Operator
 
const scienceStudents = [
    "hari",
    "dinesh",
    "bhanu"
];
 
const commerceStudents = [
    "sanjay",
    "naidu",
    "lakshmi"
];
 
// Merge both arrays
const studentDatabase = [...scienceStudents, ...commerceStudents];
 
console.log("Student Database:");
console.log(studentDatabase);
 
// Output
 
// Student Database:
// [
 // 'hari',
 // 'dinesh',
 // 'bhanu',
 // 'sanjay',
 // 'naidu',
 // 'lakshmi'
// ]
 
// Task 10: Online Exam System
// Using Rest Operator
 
function calculateTotalMarks(studentName, ...marks) {
    let total = 0;
 
    for (let mark of marks) {
        total += mark;
    }
 
    console.log("Student Name: " + studentName);
    console.log("Total Marks: " + total);
}
 
// Function Call
calculateTotalMarks("Arun", 85, 90, 78, 88, 92);
 
// Output
 
// Student Name: Arun
// Total Marks: 433
 
// Task 11: Employee Profile
// Object Destructuring
 
const employee = {
    name: "Arun",
    department: "IT",
    salary: 50000,
    experience: 5
};
 
// Destructuring
const { name, department, salary1, experience } = employee;
 
// Display separately
console.log("Name:", name);
console.log("Department:", department);
console.log("Salary:", salary1);
console.log("Experience:", experience, "years");
 
// Output
 
// Name: Arun
// Department: IT
// Salary1: 50000
// Experience: 5 years
 
// Task 12: Product Inventory Filter
// Using filter()
 
const products = [
    { name: "Laptop", price: 60000, category: "Electronics" },
    { name: "Headphones", price: 3000, category: "Electronics" },
    { name: "Mobile Phone", price: 25000, category: "Electronics" },
    { name: "Shoes", price: 4500, category: "Fashion" },
    { name: "Smart TV", price: 55000, category: "Electronics" }
];
 
// Filter products with price above ₹5000
const expensiveProducts = products.filter(product => product.price > 5000);
 
console.log("Products above ₹5000:");
console.log(expensiveProducts);
 
// Output
 
// Products above ₹5000:
 
// [
//   { name: 'Laptop', price: 60000, category: 'Electronics' },
//   { name: 'Mobile Phone', price: 25000, category: 'Electronics' },
//   { name: 'Smart TV', price: 55000, category: 'Electronics' }
// ]
 
// Task 13: Find First Premium Customer
// Using find()
 
const customers = [
    { name: "hari", purchaseAmount: 25000 },
    { name: "dinesh", purchaseAmount: 45000 },
    { name: "bhanu", purchaseAmount: 60000 },
    { name: "sanjay", purchaseAmount: 75000 }
];
 
// Find the first customer whose purchase amount exceeds ₹50,000
const premiumCustomer = customers.find(
    customer => customer.purchaseAmount > 50000
);
 
console.log("First Premium Customer:");
console.log(premiumCustomer);
 
// Output
 
// First Premium Customer:
 
// {
//   name: 'bhanu',
//   purchaseAmount: 60000
// }
 
// Task 14: Company Expense Tracker
// Using reduce()
 
const expenses = [12000, 8000, 15000, 5000, 10000];
 
// Calculate total expenses
const totalExpenses = expenses.reduce(
    (total, expense) => total + expense,
    0
);
 
console.log("Total Company Expenses: ₹" + totalExpenses);
 
// Output
 
// Total Company Expenses: ₹50000
 
// Task 15: Gaming Tournament Verification
// Using every()
 
const players = [
    { name: "hari", age: 20 },
    { name: "dinesh", age: 22 },
    { name: "bhanu", age: 19 },
    { name: "sanjay", age: 21 }
];
 
// Check if all players are above 18
const allEligible = players.every(player => player.age > 18);
 
console.log("All players are above 18:", allEligible);
 
// Output
 
// All players are above 18: false
 
// Task 16: Job Portal Search
// Using some()
 
const candidates = [
    { name: "hari", skills: ["JavaScript", "Node.js"] },
    { name: "dinesh", skills: ["Python", "Django"] },
    { name: "bhanu", skills: ["React", "JavaScript"] },
    { name: "sanjay", skills: ["Java", "Spring"] }
];
 
// Check if at least one candidate knows React
const knowsReact = candidates.some(
    candidate => candidate.skills.includes("React")
);
 
console.log("At least one candidate knows React:", knowsReact);
 
// Output
 
// At least one candidate knows React: false
 
// Task 17: Mobile Number Validator
// Using length and startsWith()
 
let mobileNumber = "9876543210";
 
if (
    mobileNumber.length === 10 &&
    (
        mobileNumber.startsWith("6") ||
        mobileNumber.startsWith("7") ||
        mobileNumber.startsWith("8") ||
        mobileNumber.startsWith("9")
    )
) {
    console.log("Valid Mobile Number");
} else {
    console.log("Invalid Mobile Number");
}
 
// Output
 
// Invalid Mobile Number
 
// Task 18: URL Slug Generator
// Using split() and join()
 
let title = "Learn JavaScript Complete Course";
 
let slug = title
    .toLowerCase()
    .split(" ")
    .join("-");
 
console.log(slug);
 
// Output
 
// learn-javascript-complete-course
 
// Task 19: Employee Sorting Dashboard
// Using sort()
 
const employees = [
    { name: "hari", salary: 50000 },
    { name: "dinesh", salary: 75000 },
    { name: "bhanu", salary: 45000 },
    { name: "sanjay", salary: 60000 }
];
 
// Highest → Lowest
const highestToLowest = [...employees].sort(
    (a, b) => b.salary - a.salary
);
 
console.log("Highest to Lowest Salary:");
console.log(highestToLowest);
 
// Lowest → Highest
const lowestToHighest = [...employees].sort(
    (a, b) => a.salary - b.salary
);
 
console.log("Lowest to Highest Salary:");
console.log(lowestToHighest);
 
// Output
 
// Highest to Lowest Salary:
// [
//   { name: 'dinesh', salary: 75000 },
//   { name: 'sanjay', salary: 60000 },
//   { name: 'hari', salary: 50000 },
//   { name: 'bhanu', salary: 45000 }
// ]
 
// Lowest to Highest Salary:
// [
//   { name: 'bhanu', salary: 45000 },
//   { name: 'hari', salary: 50000 },
//   { name: 'sanjay', salary: 60000 },
//   { name: 'naidu', salary: 75000 }
// ]
 
// Task 20: Movie Booking System
// Using map()
 
const movies = [
    "sahoo",
    "sanjay",
    "darling",
    "bhahubali"
];
 
// Create booking IDs for each movie
const bookingIds = movies.map((movie, index) => {
    return {
        movieName: movie,
        bookingId: "MOV" + (index + 1)
    };
});
 
console.log("Movie Booking Details:");
console.log(bookingIds);
 
// Output
 
// Movie Booking Details:
 
// [
//   { movieName: 'sahoo', bookingId: 'MOV1' },
//   { movieName: 'sanjay', bookingId: 'MOV2' },
//   { movieName: 'darling', bookingId: 'MOV3' },
//   { movieName: 'bhahubali', bookingId: 'MOV4' }