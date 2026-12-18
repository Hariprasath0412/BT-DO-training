//class example
class Employee {
  constructor(name, employeeID, phoneNumber = null) {
    this.name = name;
    this.employeeID = employeeID;
    this.phoneNumber = phoneNumber;
  }

  getName() {
    return this.name;
  }
}

const hariEmployee = new Employee("hari", 12, 9878374);
console.log(hariEmployee);
console.log(hariEmployee.getName());

//Object
const EmployeeUsingObject = {
  name: "Hariprasath",
  phoneNumber: 98376264871,
  employeeID: 12,
};

console.log(EmployeeUsingObject.name);
