function solve(num, inputArr) {
 let arr = []
 for(let i = 0; i < num ;i++){
    arr.push(inputArr[i])
 }
 let revArr = []
 for(let i = arr.length - 1;i >= 0 ;i--){
    revArr.push(arr[i])
 }
    console.log(revArr.join(" "));
    
}
solve(3, [10, 20, 30, 40, 50])