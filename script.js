let students = [
{
    name: "Naveen",
    id: 101,
    mark: 85
},
{
    name: "John",
    id: 102,
    mark: 45
},
{
    name: "Arun",
    id: 103,
    mark: 25
}
];

console.log("All Students");
for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}

console.log("\nStudent Names");
for (let i = 0; i < students.length; i++) {
    console.log(students[i].name);
}

console.log("\nSearch Student ID 102");
for (let i = 0; i < students.length; i++) {
    if (students[i].id === 102) {
        console.log(students[i]);
    }
}

console.log("\nPassed Students");
for (let i = 0; i < students.length; i++) {
    if (students[i].mark >= 35) {
        console.log(students[i]);
    }
    else{
        console.log(students[i].name + " is failed");
    }
}

console.log("Total Students =", students.length);

//task-2

let employees = [
{
    name: "Naveen",
    salary: 30000
},
{
    name: "John",
    salary: 45000
},
{
    name: "Arun",
    salary: 60000
}
];

console.log("Highest Salary");
let highest = employees[0];
for (let i = 1; i < employees.length; i++) {
    if (employees[i].salary > highest.salary) {
        highest = employees[i];
    }
}

console.log("Employee :", highest.name);
console.log("Salary : ₹" + highest.salary);

console.log("Lowest Salary");
let lowest = employees[0];
for (let i = 1; i < employees.length; i++) {
    if (employees[i].salary < lowest.salary) {
        lowest = employees[i];
    }
}
console.log("Employee :", lowest.name);
console.log("Salary : ₹" + lowest.salary);

console.log("Salary After Bonus");
for (let i = 0; i < employees.length; i++) {
    let newSalary = employees[i].salary + 5000;

    console.log(employees[i].name + " : ₹" + newSalary);
}

console.log("Total Salary");
let totalSalary = 0;
for (let i = 0; i < employees.length; i++) {
    totalSalary = totalSalary + employees[i].salary;
}

console.log("Total Salary : ₹" + totalSalary);

console.log("Employees Earning Above ₹40,000");
for (let i = 0; i < employees.length; i++) {
    if (employees[i].salary > 40000) {
        console.log(employees[i].name + " : ₹" + employees[i].salary);
    }
}

//task-3

let products = [
    {
        name: "Laptop",
        price: 50000
    },
    {
        name: "Mouse",
        price: 500
    },
    {
        name: "Keyboard",
        price: 1500
    }
];

console.log("Product Names");
for (let i = 0; i < products.length; i++) {
    console.log(products[i].name);
}

let totalBill = 0;
for (let i = 0; i < products.length; i++) {
    totalBill = totalBill + products[i].price;
}
console.log("Total Bill : ₹" + totalBill);

console.log("Search Product");
let found = false;
for (let i = 0; i < products.length; i++) {
    if (products[i].name === "Mouse") {
        console.log("Product Found");
        console.log("Name  : " + products[i].name);
        console.log("Price : ₹" + products[i].price);
        found = true;
    }
}

if (found === false) {
    console.log("Product Not Found");
}

console.log("Products After 10% Discount");
for (let i = 0; i < products.length; i++) {
    let discountPrice = products[i].price - (products[i].price * 10 / 100);
    console.log(products[i].name + " : ₹" + discountPrice);
}

let finalBill = 0;
for (let i = 0; i < products.length; i++) {
    finalBill = finalBill + (products[i].price - (products[i].price * 10 / 100));
}
console.log("Final Bill : ₹" + finalBill);

//task-4


let account = {
    name: "Naveen",
    balance: 50000
};

account.balance = account.balance + 10000;
console.log("Balance After Deposit : ₹" + account.balance);

account.balance = account.balance - 5000;
console.log("Balance After Withdrawal : ₹" + account.balance);

console.log("Current Balance : ₹" + account.balance);


console.log("Balance Check");
if (account.balance < 20000) {
    console.log("Balance is below ₹20,000");
} else {
    console.log("Balance is above ₹20,000");
}


console.log("Account Details");
console.log("Account Holder : " + account.name);
console.log("Current Balance : ₹" + account.balance);

//task-5

let username = prompt("Enter Username:");
let password = prompt("Enter Password:");

if (username === "admin" && password === "1234") {
    console.log("Welcome");
} else {
    console.log("Invalid Username or Password");
}

//task-6

let color = prompt("Enter Signal Color:");

switch (color) {
    case "Red": console.log("Stop"); break;
    case "Yellow":console.log("Ready"); break;
    case "Green":console.log("Go"); break;

    default:console.log("Invalid Color");
}

//task-7

let choice = 2;
let balance = 5000;

switch (choice) {
    case 1: console.log("Balance: ₹" + balance); break;
    case 2:
        balance = balance + 1000;
        console.log("Deposit Successful");
        console.log("New Balance: ₹" + balance);
        break;

    case 3:
        balance = balance - 500;
        console.log("Withdraw Successful");
        console.log("New Balance: ₹" + balance);
        break;

    case 4: console.log("Exit");break;

    default: console.log("Invalid Choice");

}


//task-8

let score = [10, 25, 40, 60, 80, 100];

let Highest = Math.max(...score);
let Lowest = Math.min(...score);

let Total = score.reduce((sum, value) => sum + value, 0);

let average = Total / score.length;

console.log("Highest Score:", Highest);
console.log("Lowest Score:", Lowest);
console.log("Total Score:", Total);
console.log("Average Score:", average);

//task-9

let age = Number(prompt("Enter your age"));

if (age >= 18) {
    let ticket = confirm("Do you want to watch the movie?");

    if (ticket) {
        console.log("Allow Movie");
    } else {
        console.log("Movie Cancelled");
    }
} else {
    console.log("Not Allowed");
}

//task-10

let token = Number(prompt("Enter Token (1-3):"));

switch (token) {
    case 1: console.log("Doctor A"); break;
    case 2: console.log("Doctor B"); break;
    case 3: console.log("Doctor C"); break;
    default: console.log("Invalid Token");
}

//task-11

let fruits = ["Apple", "Orange", "Banana"];

console.log(fruits);

console.log(fruits.push("Mango"));   
console.log(fruits);

console.log(fruits.pop());          
console.log(fruits);

console.log(fruits.shift());         
console.log(fruits);

console.log(fruits.unshift("Apple"));
console.log(fruits);

console.log(fruits.splice(1, 1, "Grapes")); 
console.log(fruits);

console.log(fruits.slice(0, 2));     
console.log(fruits);


//task-12

let Employees = [
    { name: "A", salary: 20000 },
    { name: "B", salary: 35000 },
    { name: "C", salary: 50000 },
    { name: "D", salary: 70000 }
];

let updatedSalary = Employees.map(employee => ({
    name: employee.name,
    salary: employee.salary + 5000
}));

console.log("Updated Salaries:");
console.log(updatedSalary);

let highSalary = Employees.filter(employee => employee.salary > 30000);

console.log("Salary Greater Than ₹30,000:");
console.log(highSalary);

let foundEmployee = Employees.find(employee => employee.salary === 50000);

console.log("Employee with Salary ₹50,000:");
console.log(foundEmployee);


let TotalSalary = Employees.reduce((total, employee) => total + employee.salary, 0);
console.log("Total Salary:", TotalSalary);


let moreThan60k = Employees.some(employee => employee.salary > 60000);
console.log("Any employee earns more than ₹60,000:", moreThan60k);


let moreThan15k = Employees.every(employee => employee.salary > 15000);
console.log("Every employee earns more than ₹15,000:", moreThan15k);

//task-13

let company = " Stackly IT ";

console.log("Uppercase:", company.toUpperCase());
console.log("Lowercase:", company.toLowerCase());
console.log("Trim:", company.trim());
console.log("Replace:", company.replace("IT", "Software"));
console.log("Includes Stackly:", company.includes("Stackly"));
console.log("Split:", company.trim().split(" "));

//task-14

let timer = setInterval(function () {
    let currentTime = new Date();
    console.log(currentTime.toLocaleTimeString());
}, 1000);

setTimeout(function () {
    clearInterval(timer);
    console.log("Timer Stopped");
}, 10000);

//task-15

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(products => {

        console.log("Product Titles:");
        products.forEach(product => {
            console.log(product.title);
        });

        console.log("Prices:");
        products.forEach(product => {
            console.log(product.price);
        });

        console.log("Products Costing More Than ₹100:");
        products
            .filter(product => product.price > 100)
            .forEach(product => {
                console.log(product.title, "-", product.price);
            });

        console.log("Total Products:", products.length);

        console.log("Category Names:");
        products.forEach(product => {
            console.log(product.category);
        });

    })
    .catch(error => console.log(error));

//bonous task


let payrollEmployees = [
    { id: 101, name: "Naveen", salary: 40000 },
    { id: 102, name: "Bhargav", salary: 45000 },
    { id: 103, name: "Sree", salary: 70000 },
    { id: 104, name: "Pavi", salary: 35000 }
];

let Choice = 1; 

function display(data, callback) {
    callback(data);
}

switch (Choice) {

    case 1:
        console.log("View Employees");

        display(payrollEmployees, function (data) {
            data.forEach(employee => console.log(employee));
        });
        break;

    case 2:
        console.log("Search Employee by ID");

        let searchId = 102;

        let employee = payrollEmployees.find(employee => employee.id === searchId);

        if (employee) {
            console.log(employee);
        } else {
            console.log("Employee Not Found");
        }
        break;

    case 3:
        console.log("Add Bonus");

        let bonusEmployees = payrollEmployees.map(employee => ({
            id: employee.id,
            name: employee.name,
            salary: employee.salary + 5000
        }));

        console.log(bonusEmployees);
        break;

    case 4:
        console.log("Highest Salary");

        let highestSalary = payrollEmployees.reduce((employee1, employee2) =>
            employee1.salary > employee2.salary ? employee1 : employee2
        );

        console.log(highestSalary);
        break;

    case 5:
        console.log("Lowest Salary");

        let lowestSalary = payrollEmployees.reduce((employee1, employee2) =>
            employee1.salary < employee2.salary ? employee1 : employee2
        );

        console.log(lowestSalary);
        break;

    case 6:
        console.log("Total Salary");

        let payrollTotalSalary = payrollEmployees.reduce((total, employee) =>
            total + employee.salary, 0
        );

        console.log("Total Salary : ₹" + payrollTotalSalary);
        break;

    case 7:
        console.log("Employees Earning Above ₹40,000");

        let filteredEmployees = payrollEmployees.filter(employee => employee.salary > 40000);

        console.log(filteredEmployees);
        break;

    case 8:
        console.log("Employee Report");

        payrollEmployees.forEach(employee => {
            console.log(`
Employee ID   : ${employee.id}
Employee Name : ${employee.name}
Salary        : ₹${employee.salary}
-----------------------------
`);
        });
        break;

    case 9:
        console.log("Current Date & Time");

        let today = new Date();

        console.log(today.toLocaleDateString());
        console.log(today.toLocaleTimeString());
        break;

    case 10:
        console.log("Fetch Employee Data");

        fetch("https://dummyjson.com/users")
            .then(response => response.json())
            .then(data => console.log(data.users))
            .catch(error => console.log(error));

        break;

    case 11:
        console.log("Exit");
        break;

    default:
        console.log("Invalid Choice");
}