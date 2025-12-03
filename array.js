 /* const fruits = ['apple', 'banana'];
const newLength = fruits.push('orange');
console.log(fruits);
console.log(newLength); */

/* const fruits = ['apple', 'banana'];
const newLength = fruits.unshift('orange');
console.log(fruits);
console.log(newLength); */ 


// fruits.unshift("kivi", "mango");
// console.log(fruits);


/* const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = arr1.concat(arr2);
console.log(combined);
console.log(arr1); */


/* let fruits = ['apple', 'banana', 'orange'];
let removedElement = fruits.pop();
console.log(fruits);
console.log(removedElement);  */


/* let fruits = ['apple', 'banana', 'orange'];
let removedElement = fruits.shift();
console.log(fruits);
console.log(removedElement); */

/* const fruits = ['apple', 'banana', 'orange', 'apple','grape'];
console.log(fruits.indexOf('banana'));
console.log(fruits.indexOf('kiwi'));

console.log(fruits.indexOf('apple'));
console.log(fruits.indexOf('apple', 1)); */


/* let words = ["apple","banana","kiwi"];
let length = words.map(word => word.length);
console.log(length); */



/* let words = ["apple", "banana", "kiwi"];
const lengths = words.map(m => m.length);
console.log(lengths); */


const arr1 = [1,2,3];
const arr2 = [4,5,6];
const combine = [...arr1, ...arr2];
console.log(combine);

let words = ["car", "bicycle", "aeroplane", "bus"];
// Expected: "aeroplane"
Find the longest word from the array (using reduce)




let words = ["car", "bicycle", "aeroplane", "bus"];

let longest = words.reduce((longestWord, currentWord) => {
  return currentWord.length > longestWord.length ? currentWord : longestWord;
}, "");

console.log(longest); 

let nums = [1, 2, 3, 4, 5, 6];

let result = nums.slice(-3).map(n => n * 2);

console.log(result); // [8, 10, 12]

// Output: "aeroplane"

let nums = [1, 2, 3, 4, 5];

let result = nums
  .filter(n => n % 2 !== 0)   // take only odd numbers → [1, 3, 5]
  .map(n => n ** 2)           // square them → [1, 9, 25]
  .reduce((acc, n) => acc * n, 1); // multiply all → 225

console.log(result); // 225






