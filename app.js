//sync and async functions

// console.log("start line...");

//calling a normal function
// displayCounting();

// console.log("finish line...");

// normal function / sync function 
//function defination
// function displayCounting(){
//     for(let i=1;i<=1000;i++){
//         console.log(i);
//     }
// }


const prompt=require("prompt");

console.log("start");
prompt.start();

const promise = prompt.get(["id","name"]);
//in case of fullfiled
promise.then(result=>{
    console.log(`Id: ${result.id}`);
    console.log(`Name: ${result.name}`);
});

//in case of error
promise.catch(error=>{
    console.log(error.message);
});

promise.finally(()=>{
    console.log("it must execute");
});

console.log("done");
