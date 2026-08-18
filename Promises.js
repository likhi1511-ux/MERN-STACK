console.log("start");
const promise = new Promise((resolve, reject) => {

    setTimeout(() => {
        resolve("Data fetched successfully");
    }, 4000)

})
async function test(){
    const result=await promise;
    console.log(result);
}
test()

promise.then((result) => {
    console.log(result);
}).catch((error) => {
    console.log(error);
});

console.log("end");


async function hello() {
    return "hello";
}

hello().then((result) =>{ console.log(result)});


console.log("1");

setTimeout(() => {
    console.log("2");
}, 0);

console.log("2");

console.log("3");
fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then((data) => console.log(data))
       .catch((error) => console.log(error))
       async function getData(){
        const res =await fetch('https://jsonplaceholder.typicode.com/todos/1')
        const data=response.json();
        console.log(data);
       }