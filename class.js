class Student{ 
    constructor(sID, sName){
        this.id = sID;
        this.name = sName;
        this.school = "ABC School";
    }
}
const student1 = new Student(101, "Alice");
const student2 = new Student(102, "Bob");
console.log(student1, student2);