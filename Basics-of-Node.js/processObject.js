//process objects

console.log(process.pid);

console.log(process.argv);
// console.log(process.env);
console.log(process.platform);
console.log(process.version);
// console.log(process.config);

process.exitCode = 0;

console.log(process.cwd());

//input output example
process.stdout.write("Enter your name");
process.stdin.setEncoding("utf-8");
process.stdin.on("data", (data) => {
  console.log("Welcome ", data);
});
