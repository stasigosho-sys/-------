function solve(arr){
    let shop = {}
    for(el of arr){
        el = el.split(" ")
        let articule = el[0]
        let quantity = Number(el[1])
        
        if(shop.hasOwnProperty(articule)){
        shop[articule] += Number(quantity)
        }else{
            shop[articule] = quantity
        }

    }
    for(el in shop){
        console.log(`${el} -> ${shop[el]}`);
        
    }
}
solve(['tomatoes 10',
'coffee 5',
'olives 100',
'coffee 40']
)