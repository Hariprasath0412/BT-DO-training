//Console object

console.log("this is console output");
console.warn("this is console warning");
console.error("This is console error");

const sampleObject = {
  name: "hariprasath",
  age: 12,
  native: "Salem",
};

console.table(sampleObject);
console.dir(sampleObject);
console.log("-------------------------------");
console.time();

for (let i = 0; i < 1000000000; i++) {}

console.timeEnd();
// console.clear();

function first() {
  second();
}

function second() {
  third();
}

function third() {
  console.trace("Traced stack");
}

first();

console.assert(10 > 20, "False Condition");

console.group("Employee");
console.log("Name: Hari");
console.log("Department: Development");
console.groupEnd();

console.log("Completed");
