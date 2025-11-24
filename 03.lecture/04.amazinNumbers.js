function solve(num) {
    let sum = 0
    num = num.toString()
    for (let i = 0; i < num.length; i++) {
        sum += Number(num[i])
    }
    let result = sum.toString().includes("9")
    console.log(`${num} Amazing? ${result ? "True" : "False"}`)
    }
solve(1233)