export class Person {
    //attributes
    FirstName : string;
    LastName : string;
    Age : number;

    constructor() {
        this.FirstName = "Richard"
        this.LastName = "Sanchez"
        this.Age = 18
    }
    //methods
    sayhello()
    {
        console.log("hello "+(this.FirstName));
    }

    showinfo()
    {
        console.log(
            this.FirstName,
            this.LastName,
            this.Age
        );
    }
}


export class Book {
    //attributes
    Title : string;
    Author : string;
    constructor() {
        this.Title = "Umineko"
        this.Author = "Ryuski07"
    }
}


export class Rectangle {
    //attributes
    Width : number;
    Height : number;
    constructor() {
        this.Width =  23
        this.Height =  38
    }
    //methods
    getArea()
    {
        console.log(
            "Height" +this.Height,
            "Width" +this.Width
        );
    }
}


export class Student {
    //attribute
    Name : string;
    Grade : number;
    constructor() {
        this.Name = "Richard"
        this.Grade = 7
    }
    //methods
    displayStudent()
    {
        console.log(
            "Name :"+ this.Name,
            "Name :"+ this.Grade            
        );
    }
}

export class Product {
    //attributes
    Name : string;
    Price : number;
    constructor() {
        this.Name = "Pizza"
        this.Price = 19
    }
}

export class City {
    //attributes
    Name : string;
    Population : number;
    constructor() {
        this.Name = "Verona"
        this.Population = 203
    }
    //methods
    describe()
    {
        console.log(
            "Name :"+ this.Name,
            "Name :"+ this.Population
        );
    }
} 

export class Computer{
    //attributes
    Brand : string;
    Ram : number;
    constructor() {
        this.Brand = "Asus"
        this.Ram = 4
    }
}