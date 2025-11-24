function solve(input){
    let wordsToArr = input.toLowerCase().split(" ")
    let wordsObj = {}
    
    for(let words of wordsToArr){
        let num = 0
        if(wordsObj.hasOwnProperty(words)){
            num = wordsObj[words]
        }
        num++;
        wordsObj[words] = num
    }
    let entries = Object.entries(wordsObj)
    let output = []
    for(let el of entries){
        if(el[1] % 2 !== 0){
        output.push(el[0])
        
        }
    }
    console.log(output.join(" "));
    
    }
    
solve('Java C# Php PHP Java PhP 3 C# 3 1 5 C#')