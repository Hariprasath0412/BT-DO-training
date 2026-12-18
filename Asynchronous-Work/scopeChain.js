//scope example 1
function outer() {
  const number = 12;

  function inner() {
    console.log(number);
  }
  inner();
}

outer();

//scope example 2
function outer1() {
  const name = "hari";

  function inner1() {
    const name = "prasath";

    function lower1() {
      const name = "Someone";
      console.log(name);
    }

    lower1();
    console.log(name);
  }
  inner1();
  console.log(name);
}

outer1();
