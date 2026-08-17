let name = "Likhitha";
let dept = "cv";

console.log("I am " + name + " from " + dept);
console.log(`I am ${name} from ${dept}`);
let mixed=[10,"hello",false]
mixed.push(20);// add element to end
mixed.pop();//  remove element in the end
console.log(mixed)

function greet(name) {
    console.log("Hello " + name);
}

function fun(callback) {
    let name = "from callback";
    callback(name);
}

fun(greet);

const greet1 = () => {
    return "hello";
};

console.log(greet1());

greet("qwerty");

console.log(e);
var e = 80;

console.log("working");

var a = 10;
var a = 20; // redeclaration allowed with var
console.log(a);

let b = 10;
b = 20; // reassignment
console.log(b);

var x = 10;

{
    var x = 20;
}

console.log(x); // 20

let y = 10;

{
    let y = 20;
}

console.log(y); // 10

// Use different variable names here
let name2 = "xyz";
let isStudent = true;
let dept2 = null;

console.log(typeof name2);
console.log(typeof dept2);
console.log(typeof isStudent);

let object = {
    name: "A",
    age: 30
};

let copy = object;
copy.age = 45;

console.log(object.age);

console.log(5 == "5");   // true
console.log(5 === "5");  // false

console.log(0 || "Default");

let value = 0;
console.log(value ?? 18);

let age = 30;

let result = age >= 18
    ? "Eligible for voting"
    : "Not eligible for voting";

console.log(result);

let num = 20;

let result2 = num % 2 == 0
    ? "even"
    : "odd";

console.log(result2);
