function solve(day) {
    let days = ["Monday","Tuesday","Wednesday","Thurstday","Friday","Saturdat","Sunday"]
    if(day >= 1 && 7 >= day){
        console.log(days[day-1]);
        
    }
    else{
        console.log("Invalid day!");
        

    }
}
solve(7)