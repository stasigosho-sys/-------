function solve(arr1, arr2) {
    let firstArr = arr1
    let secondArr = arr2
    let newArr = []
    let firstArrL = firstArr.length
    for (let i = 0; i < firstArrL; i++) {
        if (i % 2 === 0) {
            let sum = 0
            sum = Number(firstArr[i]) + Number(secondArr[i])
            newArr.push(sum)
        } else {
            let sum = 0
            sum = firstArr[i] + secondArr[i]
            newArr.push(sum)
        }
    }
    console.log(newArr.join(' - '));
} 
solve(['5', '15', '23', '56', '35'],
    ['17', '22', '87', '36', '11'])