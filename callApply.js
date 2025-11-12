const normalPerson = {
    firstName: "John",
    lastName: "Doe",
    salary: 50000,
    getFullName: function(){
        console.log(this.firstName, this.lastName);
    },
    chargeBill: function(amount, tips, tax){
         console.log(this);
        this.salary = this.salary - amount - tips - tax;
        return this.salary;
    }
}

const heroPerson = {
    firstName: "hero",
    lastName: "balam",
    salary: 70000
}

const friendlyPerson = {
    firstName: "golam",
    lastName: "robbani",
    salary: 60000
}
// const heroBillCharge  = normalPerson.chargeBill.bind(heroPerson);
// heroBillCharge(1000);

// normalPerson.chargeBill.call(heroPerson, 2000, 200, 100);
// normalPerson.chargeBill.call(friendlyPerson, 3000, 300, 200);
// console.log(heroPerson.salary);
// console.log(friendlyPerson.salary);

normalPerson.chargeBill.apply(heroPerson, [4000, 400, 300]);
console.log(heroPerson.salary);