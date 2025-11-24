function solve(country){
    if(country === "England" || country === "USA"){
        console.log("English")
    }
   else if (country === "Argentina" || country === "Spain" || country === "Mexico") {
        console.log("Spanish")
        
    } else {
        console.log("unknown");
        
    }
}
solve("Mexico")
solve("Germany")
solve("Spain")
solve("England")