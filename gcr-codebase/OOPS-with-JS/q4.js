
class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        console.log(this.name + " is doing employee work");
    }
}

class Manager extends Employee {
    work() {
        console.log(this.name + " is managing " + this.department);
    }
}

let e1 = new Employee("Aman", "IT");
let m1 = new Manager("Riya", "Sales");

e1.work();
m1.work();
