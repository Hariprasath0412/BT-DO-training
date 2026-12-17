let data1 = 1;
data1 = 2; //reassignment possible

const data2 = 2;
data2 = 4; //reassignment not possible

var data3 = 3;
data3 = 6; //reassignment possible

function example() {
  const num1 = 2;
  let num2 = 3;
  var num3 = 4;
}

console.log(num1, num2, num3); // variables are not visible here

if (true) {
  const k1 = 2;
  let k2 = 3;
  var k3 = 4;
}

console.log(k3); // var variable is visible here
console.log(k1, k2); // const and let variable not visible here
