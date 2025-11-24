function solve(arr){
    let guests = []

    for(let check of arr){
        let name = check.split(" ")[0]

        if(check.includes("not")){ // човекът не идва
            if(guests.includes(name)){
                guests = guests.filter(x => x !== name);
            } else {
                console.log(`${name} is not in the list!`);
            }
        } else { // човекът идва
            if(guests.includes(name)){
                console.log(`${name} is already in the list!`);
            } else {
                guests.push(name);
            }
        }
    }

    // печат на финалния списък
    guests.forEach(g => console.log(g));
}

solve([
    'Allie is going!',
    'George is going!',
    'John is not going!',
    'George is not going!'
]);