console.log("Timer runs now");

setTimeout(() => {
  console.log("Timer finished");
}, 3000);

function example() {
  console.log("Function finished");
}

setTimeout(example, 4000);
