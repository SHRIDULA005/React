//problem statement

// let userDetail={
//     name:"shridula",
//     age: 19,
//     isFemale: true,
//     clg:"SKCET",
//     printDetails: function(){
//         return(`my name is  ${this.name}`);
//     }
// }
// console.log(userDetail.printDetails());

// let userDetail2={
//     name:"ram",
//     age: 20,
//     isFemale: true,
//     clg:"skct",
//     printDetails: function(){
//         return(`my name is  ${this.name}`);
//     }
// }
// console.log(userDetail2.printDetails());

//first class function
//when we ise call
// let printDetails= function(state,region){
//         return(`my name is  ${this.name}, i am from ${state}, my region is ${region}`);
//     }

// //apply()

// let userDetail2={
//     name:"ram",
//     age: 20,
//     isFemale: true,
//     clg:"skct",
    
// }
// // console.log(printDetails.call(userDetail2,"Tamil Nadu","India"));
// // console.log(printDetails.apply(userDetail2,["tamil Nadu","India"]))

// //bind()
// let newfunc=printDetails.bind(userDetail2,"delhi","region");
// console.log(newfunc());
////////////////////////////////////all functions are prototype/////////////////////////////////////////////////

//object create()

// let vehicle={
//     start:function(){
//         console.log("start a car");
//     },
//     stop:function(){
//         console.log("stop a car");
//     }
// }
// let car=Object.create(vehicle);
// car.start();
// car.stop();

