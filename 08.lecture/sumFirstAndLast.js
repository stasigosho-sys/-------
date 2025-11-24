function solve(arr){
    let firstNum = Number(arr.shift())
    let secoundNum = Number(arr.pop())
    let sum = 0
    sum = firstNum + secoundNum
    console.log(sum);
    
}
solve(['5', '10'])