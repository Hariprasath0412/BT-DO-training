//switch case
const day = "tuesday";

switch (day) {
  case "sunday":
    console.log("this is sunday");
    break;
  case "monday":
    console.log("this is monday");
    break;
  case "tuesday":
    console.log("this is tuesday");
    break;
  case "wednesday":
    console.log("this is wednesday");
    break;
  case "thursday":
    console.log("this is thursday");
    break;
  case "friday":
    console.log("this is friday");
    break;
  case "saturday":
    console.log("this is saturday");
    break;
  default:
    console.log("enter valid day");
}

//if-else statement
const statement = true;
if (statement) {
  console.log("This statement is true");
} else {
  console.log("This statement is false");
}

//for loop
let initial = 1;

for (let i = 0; i < 10; i++) {
  initial += 1;
}
console.log(initial); // 11
