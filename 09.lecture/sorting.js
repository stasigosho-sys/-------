function solve(arr){
    let sortedArr = []
    arr.sort((a,b) =>
        a - b
    )
    console.log(arr)

    for(let i = 0;arr.length > 0;i++){
        if(i % 2 === 0){
        let lastNum = arr.pop()
        sortedArr.push(lastNum)    
        }else{
            let firstNum = arr.shift()
            sortedArr.push(firstNum)
        }
    }
    console.log(sortedArr);
    
}
solve([34, 2, 32, 45, 690, 6, 32, 7, 19, 47])