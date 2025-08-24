class Vehicle{
    name : string;
    year : number;
    company : string;

    constructor(name : string, year : number, company : string){
        this.name = name;
        this.year = year;
        this.company = company;
    }
}

let vehicle1 = new Vehicle("Honda", 2020, "Honda");
let vehicle2 = new Vehicle("BMW", 2020, "BMW");
console.log(vehicle1);
console.log(vehicle2);