console.log("Run action : A");

setTimeout(() => {
  console.log("Run action : B");
}, 0);

setImmediate(() => console.log("Run action : C"));

console.log("Run action : D");
