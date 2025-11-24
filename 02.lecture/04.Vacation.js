function solve(num, peop, day) {
    let ourNumber = num
    let people = peop
    let ourDay = day
    let price

    if (people === "Students" && ourDay === "Friday") {
        price = 8.45

    }
    else if (people === "Students" && ourDay === "Saturday") {
        price = 9.80

    }
    else if (people === "Students" && ourDay === "Sunday") {
        price = 10.46
    }




    else if (people === "Business" && ourDay === "Friday") {
        price = 10.90

    }
    else if (people === "Business" && ourDay === "Saturday") {
        price = 15.60

    }
    else if (people === "Business" && ourDay === "Sunday") {
        price = 16

    }


    else if (people === "Regular" && ourDay === "Friday") {
        price = 15

    }
    else if (people === "Regular" && ourDay === "Saturday") {
        price = 20

    }
    else if (people === "Regular" && ourDay === "Sunday") {
        price = 22.50

    }



    if (people === "Students" && ourNumber >= 30) {
        price = (price * ourNumber) * 0.85
        console.log("Total price: " + price);

    }
    else if (people === "Business" && ourNumber >= 100) {
        price = (price * ourNumber) - (10 * price)
        console.log("Total price: " + price);


    }
    else if (people === "Regular" && ourNumber >= 10 && ourNumber <=20) {
        price = (price * ourNumber) * 0.95
        console.log("Total price: " + price);
    }
    else if(people === "Students"){
        price = price * ourNumber
        console.log("Total price: " + price);
    }
     else if(people === "Business"){
        price = price * ourNumber
        console.log("Total price: " + price);
    }

 else if(people === "Regular"){
        price = price * ourNumber
        console.log("Total price: " + price);
    }

}

solve(30,"Students","Sunday")