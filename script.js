/* console.log(1 + "2");    // "12"  → number + string = string
console.log(1 - "2");    // -1    → string converted to number
console.log("5" * "2");  // 10    → both strings converted to number
console.log("5" + 2);    // "52"  → string + number = string
console.log(true + 1);   // 2     → true → 1
console.log(false + 1);  // 1     → false → 0
console.log("10" - true); // 9    → true → 1
console.log("------ Explicit Conversion ------");
console.log(Number("123"));   // 123
console.log(Number("abc"));   // NaN
console.log(String(123));     // "123"
console.log(Boolean(0));      // false
console.log(Boolean(""));     // false
console.log(Boolean("hi"));   // true */

/* let age = 25;
age =30;
console.log(age);     

 var age1=24;
 var age1=25;
 age1=26;
console.log(age1); 

const age2=28;
console.log(age2); */
/* 


console.log(5 == "5");   //  true (string "5" is converted to number 5)
console.log(0 == false); //  true (false becomes 0)
console.log(null == undefined); //  true (special case)

console.log(5 === "5");   //  false (number !== string)
console.log(0 === false); //  false (number !== boolean)
console.log(null === undefined); //  false (different types)



console.log(a);  
var a = 10;
console.log(a);  


var a;           // hoisted
console.log(a);  // undefined
a = 10;
console.log(a);  // 10



console.log(b);  //  ReferenceError (TDZ)
let b = 20;

console.log(c);  //  ReferenceError (TDZ)
const c = 30;

greet();  

function greet() {
  console.log("Hello");
}



let name = "Santhiya";   // global scope

function greet() {
  console.log("Hello " + name); 
  // can access global variable
}

greet();  // Output: Hello Santhiya




function example() {
  if (1) {
    var count = 10;  
    // var is function-scoped, not block-scoped
  }
  console.log(count);  
  //  10 - accessible throughout the whole function
}

example();
 */


if (true) {
  let age = 20;
  const city = "Chennai";
  console.log(age);   //  20 - works inside block
  console.log(city);  //  Chennai - works inside block
}

console.log(age);   //  ReferenceError: age is not defined
console.log(city);  // ReferenceError: city is not defined



function greet() {
  console.log("Hello, this is a function declaration");
}

greet();  //  works even if called before definition (hoisted)



const greetExpr = function() {
  console.log("Hello, this is a function expression");
};

greetExpr();  //  call after declaration




const greetNamed = function greeting() {
  console.log("Hello, I’m a named function expression");
};

greetNamed();  



function process(callback) {
  console.log("Processing...");
  callback();  // calling the callback
}

function done() {
  console.log("Task Completed!");
}

process(done);  // Passing function as argument



function higherOrder(func) {
  console.log("Calling the passed function:");
  func();  // calling the function passed
}

function sayHi() {
  console.log("Hi from callback");
}

higherOrder(sayHi);  





// Normal function expression
const greet = function(name) {
  return "Hello " + name;
};

// Arrow function
const greetArrow = (name) => {
  return "Hello " + name;
};
console.log(greet("Santhiya"));      // Hello Santhiya
console.log(greetArrow("Santhiya")); // Hello Santhiya



const add = (a, b) => a + b;
console.log(add(5, 3));  // 8


const square = x => x * x;
console.log(square(4));  // 16

const hello = () => console.log("Hello!");
hello();  // Hello!




const numbers = [1, 2, 3, 4, 5];

// multiply each number by 2
const doubled = numbers.map(num => num * 2);

console.log(doubled);  
// [2, 4, 6, 8, 10]


const numbers = [1, 2, 3, 4, 5];

// get only even numbers
const evens = numbers.filter(num => num % 2 === 0);

console.log(evens);  
// [2, 4]


const students = [
  { name: "Santhiya", marks: 85 },
  { name: "Kumar", marks: 40 },
  { name: "Priya", marks: 70 },
  { name: "Arun", marks: 30 }
];

// 1) Filter students who passed (marks >= 50)
const passed = students.filter(student => student.marks >= 50);

// 2) Map to get just names
const passedNames = passed.map(student => student.name);

console.log(passedNames);
// ["Santhiya", "Priya"]















 