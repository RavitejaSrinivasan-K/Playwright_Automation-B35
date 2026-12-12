
//CONDITIONAL STATEMENTS
//IF, ELSE IF, ELSE and SWITCH 


let mark = 56

if(mark <= 100 && mark >= 85){
    console.log("GRADE : A")
}
else if(mark >= 65 && mark <= 84){
    console.log("GRADE : B")
}
else if(mark >= 35 && mark <= 64 ){
    console.log("GRADE : C")
}
else {
    console.log("FAILED")
}



//NESTED IF

let a = 123

if( a === '123' ){
   //123 === 123

   //123 <= 250
    if(a >= 250){
    console.log("Yes")
    }
    else{
    console.log('No')
    }

}
else{
    console.log('Nope')
}




//SWITCH   -  BREAK

let day = 3

switch(day){
    case 1:
        console.log("Monday")
        break
    case 2: 
        console.log("Tuesday") 
        break   
    case 3:
        console.log("Wednesday")
        break
    case 4:
        console.log("Thursday")
        break
    case 5:
        console.log('Friday')
        break
    default:
        console.log("Happy Its WeekEnd!")  
        break              
}




//LOOPS

console.log("---FOR---")
 
//FOR  - Initialization ; Condition ; Increment/Decrement

for(let i=1 ; i <= 5; i++ ){
    console.log(i)
}



console.log("---WHILE---")

//WHILE
// Initialization ;
//  Condition ; 
// Increment/Decrement


let j = 1

while(j <= 5){
    console.log(j)
    ++j
}



/**  
 * Cdate = 
 * Cmonth =
 * Cyear = 
 * 
 * while(true){
 * month - locator
 * year - locator
 * 
 * if(Cmonth == month && Cyear === year){
 * break
 * }
 * 
 * next
 * prev
 * 
 * }
 * 
 * date select
 */


console.log('---DO WHILE---')

//DO WHILE

// Initialization ;
// Increment/Decrement
//  Condition ; 

let k=1

do{
    console.log(k)
    k++
}
while(k <= 5)




console.log('---CONTINUE---')

//CONTINUE

for(let a=1 ; a <= 10; ++a){

    if( a == 6 ){
        continue
    }
    console.log(a)
}



//NESTED LOOPS
for(let i=1 ; i <= 5; i++){      //row

    for(let j=1; j <= 5 ; j++){    //column
        console.log(j)
    }
}



