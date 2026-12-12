
//1 Find Odd and Even Numbers

var arr = [11, 9, 81, 23, 23, 22, 18, 16, 73, 57 ,71]

let even = []
let odd = []

for(let i=0; i < arr.length ; i++){

if( arr[i] % 2 == 0 ){
    even.push(arr[i])
}
else{
    odd.push(arr[i])
}

}

console.log(even)
console.log(odd)



//2. How do you check if a string is a palindrome?


//MADAM , RACE CAR, MALAYALAM


var str = "MADAM"
var lowerCase = str.toLowerCase()

var result = ""

for(let i= lowerCase.length-1 ; i >= 0 ; i--){

    result = result + lowerCase[i]
}

if(result === lowerCase ){
    console.log("Palindrome")
}else{
    console.log("Not a Palindrome")
}




var str = "RACE CAR"
var lower = str.replace(/\s/g , "")

var res = lower.split('').reverse().join('')

// console.log(lower)
// console.log(res)

if( res ===  lower){
    console.log("Palindrome1")
}else{
    console.log('Not a palidrome1')
}




// 3. Write code using a loop to check if a number is prime.

function isPrime(num){

    if(num <= 1){
        return "Not Prime"
    }

    for(let i=2 ; i < num ; i++){

        if(num % i === 0){
            return "Not a Prime"
        }
    }

    return "Prime"
}

console.log(isPrime(11))







