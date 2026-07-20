// Დაბეჭდეთ რიცხვები 2 დან 8 მდე
for (let i = 2; i <= 8; i++) {
    console.log(i);
}
// // 5 დან 35 - ის ჩათვლით დაბეჭდეთ ყოველი მეოთხე რიცხვი (უნდა დაიბეჭდოს 5,9,13…)
for (let i=5; i<=35; i+=4) {
    console.log(i);
for (let i=3; i<8; i++) * i++ {
    console.log(i);
}
// დაბეჭდეთ 3 დან 8 მდე რიცხვების ნამრავლი
let product = 1;
for (let i = 3; i < 8; i++) {
    product *= i;
}
// console.log(product);
//Გამოაცხადეთ ობიექტი person რომელსაც აქვს firstName, 
// lastName, age და 
// დაბეჭდეთ person-სრული სახელი ( სახელი და გვარი)
const person = { firstName: "Natia", 
    lastName: "Gabelaia", 
    age: 29 
};
console.log(person.firstName + " " + person.lastName);
//დაბეჭდეთ ბონუსი: თუ 
// ხელფასი არის 1000 - ბონუსი ხელფასის 20%
// ხელფასი არის 1000 დან 2000მდე  - ბონუსი ხელფასის 10%
//ხელფასი არის 2000 დან 5000მდე  - ბონუსი ხელფასის 5%
//თუ ხელფასი 5000 მეტია - ბონუსი არის 0
let salary = 8000
if (salary === 1000) {
    bonus = salary * 0.2;
} else if (salary > 1000 && salary < 2000) {
    bonus = salary * 0.1;
} else if (salary > 2000 && salary < 5000) {
    bonus = salary * 0.05;
} else if (salary > 5000) {
    bonus = 0;
}
console.log(bonus);
//დაწერეთ მასივი fruits ელემენტებით ["Apple", "Banana", "Orange"];
//  დაბეჭდეთ მასივის თითოეული წევრი.
const fruits = ["Apple", "Banana", "Orange"];
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
//დაამატეთ Grapes მასივში თავში და Pineapples ბოლოში
//  დაბეჭდეთ fruits
const fruits = ["Apple", "Banana", "Orange"];
fruits.unshift("Grapes");
fruits.push("Pineapples");
console.log(fruits);
//დაბეჭდეთ 1 დან 34 მდე რიცხვების ჯამი
let sum = 0;
for (let i = 1; i <34; i++) {
    sum += i;
}
console.log(sum);