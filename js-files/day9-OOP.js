
//OBJECT ORIENTED PROGRAMMING 

/**
 * In Javascript , Object is collection of {key : value} pair.
 *  Where each key is associated with values.
 * (Which could be a String, Number, Boolean, Array, function, even another Object).
 */


let obj = {
    name : "Tej" , 
    age : 24 , 
    course : false , 

    abc : function (){
        console.log('Hello world')
    } , 

    xyz : { company : 'TechM', empId : 786, job : true }
}


console.log(obj)


//DOT NOTATION
console.log(obj.name)

//BRACE NOTATION
console.log(obj['course'])

//CHAINING
console.log(obj.xyz.empId)

obj.abc()


//ADD
obj.arr = [10, "playwright" , true]
console.log(obj)

//UPDATE
obj.name = "Sivan"
console.log(obj)

//REMOVE
delete obj.course
console.log(obj)




/**
 * In JS, OOP has 4 main pillars:
 * Object Oriented Programming System/Structure

 1.Encapsulation
      - Wrapping data + methods together inside a class.

 2.Inheritance
      - One class inherits properties & methods from another.

 3.Polymorphism
      - Same method name, different behavior.
      1. Method OverLoading - not possible 
      2. Method OverRiding 

 4.Abstraction
      - Hide internal/Code logic implementation.    


1.  Class is a Blue print / Template for properties and Methods.
 * ClassName - PascalCase
 * methodName, propertyName - camelCase
 
2.  Constructor
      - A constructor is a special function used to create and initialize objects.

 * This is a Keyword. Use to represent current class objects.
 * Static is a keyword. Use to store unique values.
 * Static variable, Methods. We can access using only class name, 
    without creating an Object.
 * 
 * Extends is a keyword. Use to access Parent into Child.
 * Super is a keyword. Use to access from parent objects into child class.
*/




//ENCAPS

class UserOne {     //PascalCase

    constructor(user){   //Special Function
        this.user = user    //Global
    }

    login(){      //camelCase
        console.log(`Hi ${ this.user } welcome!`)
    }

    search(prodName){      //Local
        console.log("Your choosed Product is :", prodName)
    }

}


let p1 = new UserOne("Harish")   //Object


//Abstarct

p1.login()     
p1.search("Vivo x300 fe")


let p2 = new UserOne("Gokul")   //Object

p2.login()
p2.search("Vivo x500")



//Inherit
//child
class UserTwo extends UserOne{

    constructor(user, bill){
        super(user)
        this.bill = bill
    }

    payment(){
        console.log("Your bill is :" , this.bill )
    }
}


let p3 = new UserTwo("Pavithra", 22500)

p3.login()
p3.search("RedMi 8")

p3.payment()






//POLY
class UserThree extends UserTwo{

    constructor(user, bill){
        super(user , bill)
        
    }

    payment() {
        console.log('I will pay using my UPI')
    }

    logout(){
        console.log("Thank you visit")
    }
}


let p4 = new UserThree()

p4.payment()
p3.payment()
p4.logout()




//STATIC
class UserFour {

     static userCount = 0    //variable
     static prod = 0

    constructor() { 
        UserFour.userCount++
    }

    userId(){
     console.log("Your overall users count is:" , UserFour.userCount )
    }

  static productId(){     //method
        console.log(`Your overall product count is: ${++this.prod}`)
    }
} 

UserFour.productId()
let p5 = new UserFour()

p5.userId()
p5.userId()

let p6 = new UserFour()
p6.userId()

UserFour.productId()
