function solve(arr){
    let newArr = []
arr.forEach(el => {
    if(el < 0){
    newArr.unshift(el)
    }else{
        newArr.push(el)
    }
});
console.log(newArr);

}
solve(['3', '-2', '0', '-1'])