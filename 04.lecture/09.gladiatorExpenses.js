function solve(lostFights,helmet,sword,shield,armour) {
    let price = 0
    for(let i=1; i <= lostFights;i++){
        if(i % 2 === 0){
            price += helmet
        }
         if(i % 3 === 0){
            price += sword
        }
         if(i % 6 === 0){
            price += shield
        }
         if(i % 12 === 0){
            price += armour
        }
       
        
    }
    console.log(`Gladiator expenses: ${price.toFixed(2)} aureus`);
}
solve(23,12.50,21.50,40,200)