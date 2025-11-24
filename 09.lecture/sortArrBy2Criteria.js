function solve(arr){
    arr.sort((a,b) => { 
    let lengthCompare = a.length - b.length
    if (lengthCompare !== 0){
        return lengthCompare
    }else{
        return a.localeCompare(b)
    }
    }
    )
    console.log(arr);
    
}
solve(['Isacc', 'Theodor', 'Jack', 'Harrison', 'George'])