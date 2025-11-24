function solve(num1,func,num2){
    let result = 0
    switch (func) {
        case '+': result = num1 + num2;break;
        case '-': result = num1 - num2;break;
        case '/': result = num1 / num2;break;
        case '*': result = num1 * num2;break;
        
    }
    console.log(result.toFixed(2));
    
}
solve(25.5,'-',3)