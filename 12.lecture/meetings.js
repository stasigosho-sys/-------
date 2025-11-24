function solve(arr){
   let meetings = {}
   for (let orders of arr) {
    orders = orders.split(" ")
    let weekday = orders[0]
    let names = orders[1]

    if(meetings.hasOwnProperty(weekday)){
        
        console.log(`Conflict on ${weekday}!`);
    }else{
        meetings[weekday] = names
        console.log(`Scheduled for ${weekday}`);
        
    }
    
   } 
   for(el in meetings){
    console.log(`${el} -> ${meetings[el]}`);
    
   }


}
solve(['Monday Peter',
 'Wednesday Bill',
 'Monday Tim',
 'Friday Tim']
)