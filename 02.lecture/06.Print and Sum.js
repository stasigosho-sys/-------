function solve(start, end) {

    let startSum = start
    let endSum = end
    let sum = 0
    let output = ' '
    for (let i = startSum; i <= endSum; i++) {
        output += `${i} `
        sum += i
    }
    console.log(output)
    console.log(`Sum: ${sum}`);

}
solve(5, 10)