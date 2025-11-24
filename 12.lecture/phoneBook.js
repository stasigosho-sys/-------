function solve(arr){
    let assArr = {}
    for (let el of arr) {
        el = el.split(" ")
        assArr[el[0]] = el[1]       
    }
    for(let asskey in assArr){
        console.log(`${asskey} -> ${assArr[asskey]}`);
        
    }


}
solve(['Tim 0834212554',
'Peter 0877547887',
'Bill 0896543112',
'Tim 0876566344']
)