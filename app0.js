//const data=["ali","ahmed","hamza", "tayyab"];
//destructring of an array
// const [x,y,c]=data;
// console.log(x);
// console.log(y);

//object destructring 
// const p1={ Id: 1, Name : "aaaa", Price : 1000 };
// //const {Name,Price} =p1;
// const { Name : n, Price : p } =p1;
// // console.log(Name);
// // console.log(Price);
// console.log(n);
// console.log(p);

// doSomething(10,20);
// doSomething(10);
// doSomething();


//default values of paramters
// function doSomething(p1=0, p2=0){
//     console.log(p1);
//     console.log(p2);
// }

// doSomething(10, 45)

// //... as rest operator 
// function doSomething(p1, p2, ...a) {
//     console.log(p1);
//     console.log(p2);

//     if (a && a.length>0) {
//         console.log("Rest of the values")
//         a.forEach(v => {
//             console.log(v);
//         });
//     }
// }


//const data=["ali","ahmed","hamza", "tayyab"];
// const [x,y,...c]=data;
// console.log(x);
// console.log(y);
// console.log(c);
//... as expand operator 
//const newArray=["sadaf","aqsa", "tahira",...data];
//newArray.forEach(v=>console.log(v));
//try...catch...finall for error handling 
// console.log("start line...");
// try {
//     console.log("try start");
//     let x = 10;
//     x = 20;
//     console.log(`X=${x}`);
//     console.log("try end");
// }
// catch (e) {
//     console.log("catch start");
//     console.log(`Message: ${e.message}`);
//     console.log(`Name: ${e.name}`);
//     // console.log(`Stack: ${e.stack}`);
//     console.log("catch end");
//     // return;
// }
// finally {
//     console.log("it must execute");
// }
// console.log("finish line...");

// console.log("start line...");
// displayCounting();
// console.log("finish line...");

// function displayCounting(){
//     for(let i=1;i<=1000;i++){
//         console.log(i);
//     }
// }



