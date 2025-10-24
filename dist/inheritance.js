import { Book, City, Computer, Person, Product, Rectangle, Student } from "./Exericices.js";
class User extends Person {
}
class Yellow extends Book {
}
class Shape extends Rectangle {
}
class Student1A extends Student {
}
class Pizza extends Product {
}
class Verona extends City {
}
class Mypc extends Computer {
}
const person = new User();
const book = new Yellow();
const shape = new Shape();
const student = new Student();
const product = new Product();
const city = new City();
const computer = new Computer();
console.log(person.sayhello(), "age :" + person.Age);
console.log("Title : " + book.Title, "author : " + book.Author);
console.log(shape.getArea());
console.log(student.Name, "Grade :" + student.Grade);
console.log("Item : " + product.Name, "PriceTag : " + product.Price);
console.log(city.describe());
console.log("Brand : " + computer.Brand, "Ram : " + computer.Ram);
