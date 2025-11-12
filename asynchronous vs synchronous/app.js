//sync
// console.log("first line");
// console.log("second line");
// console.log("third line");

//async
//setTimeOut() which is not a part of java script it is a part of brouser( to run after 2 seconds is used)
// console.log("start");

// setTimeout(function(){
//     console.log("run after 4 sec");
// },4000)//milli seconds 4000 is 4 seconds

// setTimeout(function(){
//     console.log("run after 2 sec");
// },2000)// even if we dont give 2000 it will run after 0 sec example is given next

// setTimeout(function(){
//     console.log("run after 0 sec");
// },)

// console.log("end");

//js is single threaded language means it can execute one line at a time

//setInterval() it will run after every given interval of time

let timer=0;
let KillSwitch = setInterval(()=>{
    timer++;
    console.log("timer : ",timer);

    if(timer===10){
        clearInterval(KillSwitch);
    }
},1000)

