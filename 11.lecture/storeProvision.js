function solve(availibleProducts,orderedProducts){
    let availibleNames = []
    let availibleQuantity = []
    let orderedNames = []
    let orderedQuantity = []
    let availibleL=availibleProducts.length
    let orderedL = orderedProducts.length
    for(let i=0;i < availibleL;i++){
        if(i % 2 === 0){
            availibleNames.push(availibleProducts[i])

        }else{
            availibleQuantity.push(Number(availibleProducts[i]))

        }
    }
    for(let i=0;i < orderedL;i++){
        if(i % 2 === 0){
            orderedNames.push(orderedProducts[i])

        }else{
            orderedQuantity.push(Number(orderedProducts[i]))

        }
    }
    let availibleNamesL = availibleNames.length
    let orderedNamesL = orderedNames.length

    for(let i = 0;i < availibleNamesL;i++){

        for(let j = 0;j < orderedNamesL;j++){
            if(availibleNames[i] === orderedNames[j]){
                availibleQuantity[i] = orderedQuantity[j] + availibleQuantity[i]; 
            }
        }
    }


     for (let i = 0; i < availibleNamesL; i++) {
        console.log(`${availibleNames[i]} -> ${availibleQuantity[i]}`);
    }



    for (let j = 0; j < orderedNamesL; j++) {
        if (!availibleNames.includes(orderedNames[j])) {
            console.log(`${orderedNames[j]} -> ${orderedQuantity[j]}`);
        }
    }
}

solve([
'Chips', '5', 'CocaCola', '9', 'Bananas', '14', 'Pasta', '4', 'Beer', '2'
],
[
'Flour', '44', 'Oil', '12', 'Pasta', '7', 'Tomatoes', '70', 'Bananas', '30'
]
)