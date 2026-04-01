let names: string[] = ["sachin", "mahesh", "tejal", "neela"];
console.log("Name array:", names);
console.log("Name1:", names[0]);


// for (let iteration: number = 0; iteration < names.length; iteration++) {
//     console.log(`name at index ${iteration} is ${names[iteration]}`);
// }

let numbers: readonly number[] = [1, 2, 3, 4, 5]
let newArray = numbers.map((value) => value * 2);
console.log("Number array:" + numbers)
console.log("New Array", newArray)

let oddNumber = numbers.filter((value) => value % 2 !== 0);
console.log("Odd Numbers are", oddNumber)

let sum = numbers.reduce((accumultor, currentValue) => accumultor + currentValue, 0);
console.log("Sum of Array is :", sum);

// numbers.forEach(value)=> console.log(`Value of Array is ${value}`)