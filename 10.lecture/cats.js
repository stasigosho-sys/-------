function solve(arr){
class Cat {
    constructor(name,age){
        this.name = name,
        this.age = age
        this.meow = () => {
            console.log(`${this.name}, age ${this.age} says Meow`);
            }
        }
    }

    for (let currentString of arr) {
        let currentData = currentString.split(" ")
        let currentCat = new Cat(currentData[0],currentData[1])
        currentCat.meow()
        
    }
}
solve(['Mellow 2', 'Tom 5'])