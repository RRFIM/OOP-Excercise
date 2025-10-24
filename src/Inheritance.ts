import { Book, City, Computer, Person, Product, Rectangle, Student } from "./Exericices.js";

class User extends Person{}
class Yellow extends Book{}
class Shape extends Rectangle{}
class Student1A extends Student{}
class Pizza extends Product{}
class Verona extends City{}
class Mypc extends Computer{}


const person : User = new User();
const book : Yellow = new Yellow();
const shape : Shape = new Shape();
const student : Student = new Student();
const product : Product = new Product();
const city : City = new City();
const computer : Computer = new Computer();

console.log(person.sayhello(), "age :"+ person.Age);
console.log("Title : "+ book.Title,"author : "+ book.Author);
console.log(shape.getArea());
console.log(student.Name, "Grade :"+student.Grade);
console.log("Item : "+ product.Name, "PriceTag : "+ product.Price);
console.log(city.describe());
console.log("Brand : "+ computer.Brand, "Ram : "+ computer.Ram); 