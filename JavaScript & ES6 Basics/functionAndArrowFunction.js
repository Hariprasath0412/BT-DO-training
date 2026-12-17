function add(a, b) {
  return a + b;
}

const addWithVariable = function (a, b) {
  return a + b;
};
const addWithArrow = (a, b) => a + b;

console.log(add(5, 6));
console.log(addWithVariable(3, 4));
console.log(addWithArrow(12, 2));
