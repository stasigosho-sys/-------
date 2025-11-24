function solve(arr) {
    let thisArr = arr
    let newArr = []
    let thisArrSum = 0
    let newArrSum = 0
    let thisArrL = thisArr.length
    for (let i = 0; i < thisArrL; i++) {
        if (thisArr[i] % 2 === 0) {
            let newNumber = thisArr[i] + i
            newArr.push(Number(newNumber))
        } else {
            let newNumber = thisArr[i] - i
            newArr.push(Number(newNumber))
        }

    }
    newArrL = newArr.length
    for (let i = 0; i < thisArrL; i++) {
        thisArrSum += thisArr[i]
    }
    for (let i = 0; i < newArrL; i++) {
        newArrSum += newArr[i]
    }
    console.log(newArr);
    console.log(thisArrSum);
    console.log(newArrSum);
}
solve([5, 15, 23, 56, 35])