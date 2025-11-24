function solve(arr){
    let wordsTofind = arr.shift().split(" ")
    let obj = {}
    for(let word of wordsTofind){
      obj[word] = 0
      
    }
    for(let el of arr){
        if(obj.hasOwnProperty(el)){
            obj[el] += 1
        }
    }
    let sortedObj = Object.entries(obj)
    sortedObj.sort((a, b) => b[1] - a[1])
   for (let [word, count] of sortedObj) {
    console.log(`${word} - ${count}`);
}

}
solve([
'this sentence', 
'In', 'this', 'sentence', 'you', 'have', 'to', 'count', 'the', 'occurances', 'of', 'the', 'words', 'this', 'and', 'sentence', 'because', 'this', 'is', 'your', 'task'
])