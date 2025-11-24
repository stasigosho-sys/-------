function mine(spice){
    spiceCol = spice
    let days=0
    let totalSpice=0
for(let spiceStart = spiceCol;spiceStart >= 100;spiceStart -= 10){
    days++
    totalSpice += spiceStart
    totalSpice -= 26

}
totalSpice -= 26
console.log(days);
console.log(totalSpice);

}
mine(111)