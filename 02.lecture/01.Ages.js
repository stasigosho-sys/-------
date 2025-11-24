function solve(num) {
    let number = num
    if(0 <= number && number <=2){
        console.log("baby");
    }
    else if(3 <= number && number <= 13){
         console.log("child");
    }
    else if(14 <= number && number <= 19){
         console.log("teenager");
    }
    else if(20 <= number && number <= 65){
         console.log("adult");
    }
    else if(66 <= number){
         console.log("elder");
    }
    else if(number < 0){
        console.log("out of bounds");
        
    }
}
solve(-80)