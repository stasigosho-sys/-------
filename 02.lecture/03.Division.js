function solve(num){
    let ourNumber = num
    if(ourNumber % 10 === 0){
        console.log("The number is divisible by 10");
    }
    else if(ourNumber % 7 === 0){
        console.log("The number is divisible by 7");
    }
    else if(ourNumber % 6 === 0){
        console.log("The number is divisible by 6");
    }
    else if(ourNumber % 3 === 0){
        console.log("The number is divisible by 3");
    }
    else if(ourNumber % 2 === 0){
        console.log("The number is divisible by 2");
    }
    else{
        console.log("Not divisible");
    }
}
solve(1643)