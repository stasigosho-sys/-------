function solve(input) {

    let numAsString = input.toString()
    let sumDigits = 0
    let stringL = numAsString.length

    for (let i = 0; i < stringL; i++) {
        let currentNum = Number(numAsString[i])
        sumDigits += currentNum
    }
    console.log(sumDigits);

}
solve(245678)