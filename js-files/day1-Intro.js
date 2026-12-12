console.log("Hello World")


//VARIBALES 

//VAR - Function Scope

var a = 10

var a = 20        //Re-Declaration is alowed

a = 30            //Re-Assignment is allowed
console.log(a)



//LET - Block Scope

let b = 100 ;

// let b = 200       //Re-Declaration is not alowed
 
b = 300             //Re-Assignment is allowed
console.log(b)


{
    //local
    let b = 200
    console.log(b)
}



//CONST - Block & Immutable Scope

const c = 1000

// const c = 2000        //Re-Declaration is not alowed

// c = 3000              //Re-Assignment is not allowed
console.log(c)





//DATA TYPES 
//PRIMITIVE - IMMUTABLE (cannot be change) - STACK MEMORY

//number
var a1 = 123
console.log(typeof a1)

//string
var a2 = 'qwerty 1234 !@#$%'
console.log(typeof a2)

//boolean
var a3 = true
console.log(typeof a3)


//null
var a4 = null
console.log(typeof a4)

//undefined
var a5
console.log(typeof a5)

//NAN - Not A Number
var a6 = 'hello' + 3
console.log(typeof a6)

//INFINITY
var a7 = 1000 ** 1000
console.log(typeof a7)




//NON - PRIMITIVE - MUTABLE (can be change) - HEAP MEMORY

//ARRAY
var a8 = [101, "javascript" , false]
console.log(typeof a8)


//OBJECT
var a9 = {
    name : "Tej" , age : 23 , course : true
}

console.log(typeof a9)



//FUNCTION

function greet() {
    console.log("This is Function !!!")
}

greet()
console.log(typeof greet)




//ex : ARRAY
console.log(a8)
a8[1] = "Playwright"
console.log(a8)



// ex : OBJECT 
console.log(a9)
a9.name = "Jagan"
console.log(a9)



//ex : FUNCTION - HOISTING

greet()

function greet() {
    console.log("Today session is over")
}

greet()


console.log(g)

var g = 20
















