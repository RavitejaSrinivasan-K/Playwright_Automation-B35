

//1 Arithmetic

var a = 10
var b = 20

var c = a + b
console.log(c)

var c = a - b
console.log(c)

var c = a * b
console.log(c)

var c = a / b
console.log(c)    //Quotient

var c = a % b    //10 % 20 = 10 - It will reply least value
console.log(c)   //Reminder

var c = a ** b
console.log(c)    //Power Root



//2 ASSIGNMENT  =

var a = 20
var b = 10

a = a + b      //a = 20 + 10 = 30
console.log(a)

a = a - b     //a = 30 - 10 = 20
console.log(a)

a = a * b     //a = 20 * 10 = 200
console.log(a)

a /= b        // a = a / b  => 200 / 10 = 20
console.log(a)

a %= b        //a = 20 % 10 = 0
console.log(a)

a **= b   
console.log(a)



//3 Comparison 

var a = 100
var b = "100"

console.log( a == b )     //It will check only content value like loose checking

console.log( a === b )    //It will check content and type of value like strick checking


console.log( a < b )

console.log( a <= b )

console.log( a > b ) 

console.log( a >= b )

console.log( a != b )

console.log( a !== b )




//4 UNARY
//POST  - increment / decrement
var a = 10

var b = a++   // 10 +1

console.log(b)
console.log(a)

//PRE - increment / decrement

var c = 20

console.log( ++c )
console.log( c )




//5 LOGICAL   (true = 1) (false = 0)
// && AND , || OR , ! NOT

let age = 23

if( age >= 18 && age <= 60  && age === '23'){
    console.log("Eligible")
    
}else {
    console.log("Not Eligible")
}


/**
 *    AND - &&
 * true   true  = true
 * true   false = false
 * false  true  = false
 * false  false = false
 */


if( age >= 18 && age <= 60  || age === '23'){
    console.log("Eligible")
    
}else {
    console.log("Not Eligible")
}


/**
 *    OR - ||
 * true   true  = true
 * true   false = true
 * false  true  = true
 * false  false = false
 */




//6 Ternary  ?

age = 33

var s = (age <= 30 && age >= 18) ? true : (age == 33) ? "Yes" : "No"

console.log(s)



