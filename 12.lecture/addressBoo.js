function solve(arr){
     let addressBook = {}
     for(let el of arr){
        el = el.split(":")
        let name = el[0]
        let addres = el[1]
        addressBook[name] = addres
    
     }
      let sortedArr = Object.entries(addressBook);
    sortedArr.sort((a, b) => {
        return a[0].localeCompare(b[0]);
    });

    for (let [name, address] of sortedArr) {
        console.log(`${name} -> ${address}`);
    }
}
solve(['Tim:Doe Crossing',
 'Bill:Nelson Place',
 'Peter:Carlyle Ave',
 'Bill:Ornery Rd'])