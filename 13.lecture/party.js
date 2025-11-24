function solve(input){
    
     let guestlist = {
        vip:[],
        regular:[]
     }
     let guest = input.shift()
     while(guest !== "PARTY"){

        let firstChar = guest[0]
        if(isNaN(firstChar)){
            guestlist.regular.push(guest)
            
        }else{
            guestlist.vip.push(guest)
        }
        guest = input.shift()
     }
     for(person of input){
        if(guestlist.vip.includes(person)){
            let index = guestlist.vip.indexOf(person)
            guestlist.vip.splice(index,1);
            }else{
                let index = guestlist.regular.indexOf(person)
            guestlist.regular.splice(index,1);
            }
     }
     let vipCount = guestlist.vip.length
     let regularCount = guestlist.regular.length

     console.log(vipCount + regularCount);
     console.log(guestlist.vip.join("\n"));
     console.log(guestlist.regular.join("\n"));
     
     
     
}
solve(['7IK9Yo0h',
'9NoBUajQ',
'Ce8vwPmE',
'SVQXQCbc',
'tSzE5t0p',
'PARTY',
'9NoBUajQ',
'Ce8vwPmE',
'SVQXQCbc'
]
)