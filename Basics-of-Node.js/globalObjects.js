const fs = require("fs");
// require("./globalObject1");
console.log(globalThis.Math === Math); //true indicating Global object
console.log(globalThis.fs === fs); //false indicating non global object

//custom global object
// console.log(multiplyUsingGlobal(3, 4));
console.log(globalThis.multiplyUsingGlobal === multiplyUsingGlobal); //indicating that this is a global object
