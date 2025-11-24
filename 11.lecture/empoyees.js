function solve(arr){
for (let employeeName of arr) {
    let employee = {
        name: employeeName,
        number: employeeName.length
    }
    console.log(`Name: ${employee.name} -- Personal Number: ${employee.number}`);
    
    
}    
}
solve([
'Silas Butler',
'Adnaan Buckley',
'Juan Peterson',
'Brendan Villarreal'
]
)