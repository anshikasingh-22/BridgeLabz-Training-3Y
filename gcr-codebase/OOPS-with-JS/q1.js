
class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage() {
        return this.marks.reduce((sum, mark) => sum + mark, 0) / this.marks.length;
    }

    getGrade() {
        let avg = this.calculateAverage();

        if (avg >= 80) return "A";
        if (avg >= 60) return "B";
        if (avg >= 40) return "C";
        return "F";
    }
}

let s1 = new Student("Aman", [85, 90, 78]);
let s2 = new Student("Riya", [65, 70, 60]);
let s3 = new Student("Rahul", [30, 35, 40]);

[s1, s2, s3].forEach(student => {
    console.log(student.name);
    console.log(student.calculateAverage());
    console.log(student.getGrade());
});
