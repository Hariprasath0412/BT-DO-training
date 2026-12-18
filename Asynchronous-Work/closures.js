function closure() {
  let initialCount = 1;

  function increment() {
    return ++initialCount;
  }
  return increment;
}

const counter1 = closure();
const counter2 = closure();

console.log(counter1());
console.log(counter1());
console.log(counter1());

console.log(counter2());
console.log(counter2());
console.log(counter2());
