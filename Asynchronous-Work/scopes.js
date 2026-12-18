//functional scopes
function example() {
  const a = 10;
  let b = 20;
  var c = 30;
  console.log(a, b, c);
}
example();
// console.log(a, b, c); // Error

//block scope
if (true) {
  const a1 = 10;
  let b1 = 20;
  var c1 = 30;
  console.log(a1, b1, c1);
}

// console.log(a1, b1); //Error

console.log(c1);

//global scope

const a2 = 10;
let b2 = 20;
var c2 = 30;

console.log(a2, b2, c2);
