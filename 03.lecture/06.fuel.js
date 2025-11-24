function solve(km,passenger,gasPrice){
let fuel = (km/100) * 7 + 0.1 * passenger
let money = gasPrice * fuel
console.log(`Needed money for that trip is ${money}lv.`);

}
solve(90, 14, 2.88)