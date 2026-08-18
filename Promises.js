console.log("start");

const promise = new Promise((resolve, reject) => {

    setTimeout(() => {
        resolve("Data fetched successfully");
    }, 4000);

});

async function test() {
    const result = await promise;
    console.log(result);
}

test();

promise.then((result) => {
    console.log(result);
}).catch((error) => {
    console.log(error);
});

console.log("end");


// Async function
async function hello() {
    return "hello";
}

hello().then((result) => {
    console.log(result);
});


// setTimeout example
console.log("1");

setTimeout(() => {
    console.log("2");
}, 0);

console.log("2");

console.log("3");


// JSONPlaceholder - /todos/1
const getTodo = async () => {

    try {

        const res = await fetch(
            'https://jsonplaceholder.typicode.com/todos/1'
        );

        const data = await res.json();

        console.log(data);

    } catch (error) {
        console.log(error);
    }

};

getTodo();


// JSONPlaceholder - print names
const getData = async () => {

    try {

        const res = await fetch(
            'https://jsonplaceholder.typicode.com/users'
        );

        const data = await res.json();

        data.map((user) => {
            console.log(user.name);
        });

    } catch (error) {
        console.log(error);
    }

};

getData();