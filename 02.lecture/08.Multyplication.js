function solve(num){
    let number = num
    for(let i=1;i<=10;i++){
        sum=number * i
        console.log(`${number} * ${i} = ${sum}`)
    }
}
solve(5)
solve(10)