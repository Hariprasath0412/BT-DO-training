//All types of data types
const num = 1; // number

const str = "Hari"; //String

const bool = true; //Boolean

const nl = null; //Null

const undef = undefined; //Undefined

const sym1 = Symbol("id"); //Symbol
const sym2 = Symbol("id");

// console.log(sym1 === sym2); // output : false

const bigInt = BigInt(124456628582) || 122346656n; //Big Integer

//arithmeic
console.log(1 + 2); // + operator
console.log(2 - 1); // - operator
console.log(10 / 5); // division operator
console.log(10 * 5); // multiplication operator

//assignment;
let num1 = 10;
num1 += 10; //num = 20
num1 -= 5; //num = 15

//Comparision
let data1 = 1;
let data2 = 1;
let data3 = "1";
console.log(data1 === data2); //true
console.log(data1 === data3); //false
console.log(data1 == data2); //true

//logical
let l1 = true;
let l2 = false;
console.log(l1 && l2); // false
console.log(l1 || l2); // true
console.log(!l2); //true

//bitwise
let b1 = 5;
let b2 = 3;

console.log(b1 & b2); // 101 & 011 and comparision
