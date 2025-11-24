function solve(arr){
    for (let info of arr) {
    let [town,Latitude,Longitude] = info.split(" | ")
    let townInfo = {
        town:town,
        latitude:Number(Latitude).toFixed(2),
        longitude:Number(Longitude).toFixed(2)
    }    
    console.log(townInfo);
    }
    
    

}
solve(['Sofia | 42.696552 | 23.32601',
'Beijing | 39.913818 | 116.363625']
)