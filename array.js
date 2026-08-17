let arr = [1, 2, 3, 4, 5];
let[num1,num2,...num3]=arr//destructuring
let student={name:"abc",mark:75,age:20};
let{name,mark,age}=student
console.log(age);
let arr2=[11,22,33,44]
let arr3=[...arr,...arr2];
console.log(arr3);
const merge=(...numbers)=>console.log(numbers);
merge(1,2,3,4,5)
const merge1=(one,...numbers)=>console.log(numbers);
merge1(1,2,3,4,5)
let sumArr=arr.reduce((total,curr)=>total+curr,0)
console.log(sumArr);
function isEven(n) {
    return n % 2 === 0;
}

function isOdd(n) {
    return n % 2 !== 0;
}

let evenNum = arr.filter(isEven);
let oddNum = arr.filter(isOdd);

console.log(evenNum);
console.log(oddNum);


// map() example
function doubleNum(n) {
    return n * 2;
}

let doubledArr = arr.map(doubleNum);
let mulByFour = arr.map((n) => n * 4);

console.log(mulByFour);
console.log(doubledArr);


// Cart array
let Cart = [
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 800 },
    { name: "Monitor", price: 15500 },
    { name: "CPU", price: 45500 }
];


// Print product names
let productName = Cart.map((n) => n.name);

console.log(productName);


// Products with price greater than 10000
let expensiveProducts = Cart.filter((n) => n.price > 10000);

console.log(expensiveProducts);