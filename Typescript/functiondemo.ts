import { error } from "console";

function addnumbers() {
    let number1: number = 10;
    let number2: number = 20;
    console.log(`Addition is :${number1 + number2}`);
}
function substractNumber(num1: number, num2: number) {
    console.log(`Substraction is :${num1 - num2}`);
}
function multiplyNumber(n1: number, n2: number) {
    return n1 * n2;

}

addnumbers();
substractNumber(17, 9);
console.log(multiplyNumber(10, 3));








function personInfo(name: String, city: String, age?: number) {
    if (age) {
        console.log(`name:${name}, city:${city}, age:${age}`);
    }
    else {
        console.log(`name:${name}, city:${city}`);
    }
}

function overloadingDemo(num1: number, num2: number): number;
function overloadingDemo(str1: string, str2: string): string;
function overloadingDemo(arg1: any, arg2: any): any {
    if (typeof arg1 === "number" && typeof arg2 === "number") {
        return arg1 + arg2;
    }
    else if (typeof arg1 === "string" && typeof arg2 === "string") {
        return arg1.concat(arg2);
    }
    throw new Error("Invalid argument");
}

console.log(overloadingDemo(10, 20))
console.log(overloadingDemo("aaa", "vvvv"))



personInfo("selma", "kerala")
personInfo("selma", "kerala", 22)


const multply = (num1: number, num2: number) => {
    return num1 * num2;
}
const showName = (name: string): void => {
    console.log(`welcome ${name}`)
}


