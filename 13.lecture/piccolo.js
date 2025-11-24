function solve(input){
    let cars = {}
    
    for(let line of input){
        let [command, plate] = line.split(", ")
        if(command === "IN"){
            cars[plate] = true
        }
        if(command === "OUT"){
            delete cars[plate]
        }
    }
    let carNumbers = Object.keys(cars)
    let carNumbersL = carNumbers.length
    
        if(carNumbersL === 0){
            console.log("Parking Lot is Empty");
            
        }else{
            carNumbers.sort((a,b) => a.localeCompare(b))
            console.log(carNumbers.join("\n"));
            
    }

}
solve(['IN, CA2844AA',
        'IN, CA1234TA',
        'IN, CA9999TT',
        'OUT, CA2844AA',
        'IN, CA2866HI',
        'OUT, CA1234TA',
        'IN, CA2844AA',
        'OUT, CA2866HI',
        'IN, CA9876HH',
        'IN, CA2822UU'])