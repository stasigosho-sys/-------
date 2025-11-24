function solve(firstString,char,secoundString) {
    string1 = firstString
    char1 = char
    string2 = secoundString
    let res = string1.replace("_", char)
    let output = res === string2 ? 'Matched' : "Not Matched"
    console.log(output);
    
}
solve('Str_ng', 'i', 'String')