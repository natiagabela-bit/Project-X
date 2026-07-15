//* გამოაცხადეთ ორი ცვლადი , 
// მიანიჭეთ მნიშვნელობები 87 და 65, 
// დაბეჭდეთ (console.log()) ის რიცხვი რომელიც მეტია(გამოიყენეთ if else) 

const a = 87
const b = 65
if (a > b)
console.log(a)
else
console.log(b)

// გამოაცხადეთ ობიექტი student, 
// ფროფერთებით: firstName, lastName, age, email, marks[8,6,4,12], 
// დაბეჭდეთ student ის სახელი
const student = {firstName: "Natia", lastName: "Gabelaia", age: 29, email: "natiagabela@gmail.com", marks: [8, 6, 4, 12]}
console.log(student.firstName)
// დაბეჭდეთ student ის მესამე ქულა (4)
console.log (student.marks[2])
// გამოაცხადეთ ცვლადი a, b და c. 
// სადაც a = 23, b=a-ნახევარი, c= a-ს და b-ს ჯამი. 
// დაბეჭდეთ c *//
const a = 23
const b = a / 2
const c = a + b
console.log(c)
//გამოაცხადეთ მასივი phones ელემენტებით
// : Iphone, Samsung, Pixel, Huawei, Xiaomi 
// და დაბეჭდეთ.
const massive = ["Iphone", "Samsung", "Pixel", "Huawei", "Xiaomi"]
console.log(massive)
//დაბეჭდეთ phones მასივის პირველი და ბოლო ელემენტი 
// ( ცალ-ცალკე console.log ეგში)
console.log(massive[0])
console.log(massive[4])

