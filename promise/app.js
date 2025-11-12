//promise

// let p1=new Promise((resolve,reject)=>{
//     console.log("promise sended the request wait for it");
//     setTimeout(function(){
//         let data="i am the data coming from the backend";
//         let err="not able to get the data";
//         // resolve(data);//method to send data getting from the promise 
//         reject(err);
//     }, 2000);
// });
// //when the promise will be full filled the data will be go to .then which is a call back function
// //here we use resolve function to send the data
// p1.then(function(data){
//     console.log(data);
// }).catch(function(err){
//     console.log(err);
// })
//when we are not able to get the data it will go to .catch

//.then chaining one promise will relay on another promise 

//async await function id used instead of .then chaining problem.
//asunc await function
// async function getData(){
//     try{
//         let response= await fetch(`https://api.tvmaze.com/search/shows?q=girls`);
//         let data=await response.json();
//         return data;
//     }catch(err){
//         console.log(err);
//         throw err;
//     }
// }
// console.log(getData());

//spread operatoe
let arr=[10,20,30,40];
// let nyms=[50,60,70];

// //old way
// let ans=arr.concat(nyms);
// console.log(ans);

//modern way
// let num=[...arr,50,60,70];//here ... is a spread operator which is used to concatenatw two arrays
// console.log(num);

// let obj1={
//     name:"rahul",
//     age:19,
//     college:"SKCET"
// }

// let obj2={
//     ...obj1,
//     age:26,
//     location:"india"
// }
// console.log(obj2);

//array
// let fruits=["apple","mango","orange"];
// console.log(fruits[0]);

// let[first,second,third,fourth="banana"]=fruits;//can give names to the variables as per our wish
// console.log(second);
// console.log(fruits);

//object
let obj={
    name:"shridula",
    age:19,
    description:"student"
}

let{name,age,position}=obj;
console.log(obj.name);