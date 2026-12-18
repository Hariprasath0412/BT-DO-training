//successful promise
const promise = new Promise((resolve, reject) => {
  resolve("Success");
});

console.log(promise);

const age = 19;

const examplePromise = new Promise((resolve, reject) => {
  if (age > 18) resolve("Your age is valid");
  else reject("Your age is invalid");
});

examplePromise
  .then((message) => {
    console.log("MESSAGE :", message);
  })
  .catch((error) => {
    console.log("ERROR : ", error);
  });

console.log(Promise);

function returnPromise() {
  return new Promise((resolve, reject) => {
    resolve("This promise is returned by a function");
  });
}

returnPromise().then((message) => {
  console.log(message);
});
