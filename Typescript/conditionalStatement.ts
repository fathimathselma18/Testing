// let time: number = 10;
// if (time == 9) {
//     console.log("Welcome to SDET");
// }

import { monitorEventLoopDelay } from "perf_hooks";





// let time: number = 9;
// if (time == 9) {
//     console.log("Welcome to SDET Training.....");
// }

// let num: number = -1;
// if (num >= 0) {
//     if (num = 0) {
//         console.log("Number is zero");

//     }
//     else {
//         console.log("positive number");
//     }
// }
// else {
//     console.log("Negative number");
// }




// let time: number = 8;
// if (time >= 6 && time < 12) {
//     console.log("Good Morning");
// }
// else if (time == 12) {
//     console.log("Good noon");
// }
// else if (time > 12 && time < 20) {
//     console.log("Good evening");
// }
// else if (time > 20 && time < 23) {
//     console.log("good night");
// }
// else {
//     console.log("invalid ");
// }

let time: number = 8
switch (true) {
    case (time >= 6 && time < 12):
        console.log("Good Morning");
    case (time == 12):
        console.log("Good noon");
    case (time > 12 && time < 20):
        console.log("Good evening");
    case (time > 20 && time < 23):
        console.log("Good night");
    default: console.log("invalid");

}


let day: number = 1;
switch (day) {
    case 1: console.log("Monday");
        break;
    case 2: console.log("Tuesday");
        break;
    case 3: console.log("Wednesday");
        break;
    case 4: console.log("Thursday");
        break;
    case 5: console.log("Friday");
        break;
    case 6: console.log("Saturday");
        break;
    case 7: console.log("Sunday");
        break;
    default: console.log("invalid");
}



