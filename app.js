//1. დაწერეთ ფუნქცია რომელსაც გადასცემ ორ რიცხვს (m,n)
//  და დააბრუნებს რომელიც მეტია იმ რიცხვს ,
//  თუ რიცხვები ტოლია დააბრუნებს 0 -ს
function numbers(m, n) {
    if (m > n) {
        console.log(m)
    } else if (m < n) {
        console.log(n)
    } else {
        console.log(0)
    }
}
numbers(7, 5)
numbers(7, 9)
numbers(7, 7)
//2. დაწერეთ ფუნქცია რომელსაც გადასცემთ ორ ცვლადს(რიცხვს), 
// დააბრუნეთ რიცხვების ჯამი
function twoNumbers(a, b) {
    return a + b
}
console.log(twoNumbers(5, 7))
// 3. დაწერეთ ფუნქცია რომელიც დააბეჭდავს თქვენ სახელს და გვარს
//  ( ფუნქციას არ აქვს პარამეტრი)
function myName() {
    console.log("ნათია გაბელაია")
}
myName()
//4. დაწერეთ ფუნქცია ორი პარამეტრით : firstname და lastname
//  დააბრუნეთ სრული სახელი და დაბეჭდეთ
//  ( ფუნქცია აბრუნებს სრულ სახელს და ფუნქციის გარეთ ბეჭდავთ
function fullName(firstName, lastName) {
    return firstName + " " + lastName;
}

console.log(fullName("Natia", "Gabelaia"));
//5. Დაწერეთ ფუნქცია რომელსაც გადასცემთ ერთ რიცხვს (n)
//  და ფუნქციამ უნდა დააბრუნოს 1 დან ამ რიცხვამდე  (n-მდე) რიცხვების ნამრავლი
//  ( ანუ თუ რიცხვი არის 3 ფუნქციამ უნდა დააბრუნოს 1*2*3 -ის მნიშვნელობა,
//  დაგჭირდებათ ახალი ცვლადის გამოცხადება ფუნქციის შიგნით
//  რომელსაც მიანიჭებთ ნამრავლის მნიშვნელობას.
//  Პ.ს. გამოიყენეთ თქვენთვის სასურველი ციკლი)
function multiplyNumbers(n) {
    let a = 1;
    for (let i = 1; i < n; i++) {
        a = a * i
    }
    return a;
}
console.log(multiplyNumbers(3))
console.log(multiplyNumbers(4))
//Შემდეგი დავალებებისთვის გამოიყენეთ :ობიექტი student - 
// რომელსაც აქვს შემდეგი properties: firstName, lastName, age, scores (scores არის შემდეგი რიცხვების მასივი: 4,7,5,3,2)
// და მეთოდი fullName რომელიც აბრუნებს სტუდენტის სრულ სახელს
//  ( ობიექტი შეიცავს მეთოდს, ცალკე ფუნქციად არ უნდა დაწეროთ ) 
//6. დაბეჭდეთ  სტუდენტის სრული სახელი და ასაკი
//  (სახელი+გვარი+ასაკი  გამოიყენეთ student ობიექტის მეთოდი)
const student= {
    firstName: "Natia",
    lastName: "Gabel",
    age: 30,
    scores: [4,7,5,3,2],
    fullName: function(){
        return this.firstName + " " + this.lastName
    }

}
console.log(student.fullName() + " " +student.age)
//7. Დაწერეთ ფუნქცია რომელსაც გადასცემთ სტუდენტის ქულებს ( scores)
//  და ფუნქცია დააბრუნებს  ქულების ჯამს
function sumScores(scores) {
    let sum = 0;

    for (let i = 0; i < scores.length; i++) {
        sum = sum + scores[i];
    }

    return sum;
}

console.log(sumScores(student.scores));
//8. დაბეჭდეთ სტუდენტის სახელი და ასაკი ცალცალკე(ფუნქციისა და მეთოდის გარეშე)
console.log(student.firstName);
console.log(student.age);