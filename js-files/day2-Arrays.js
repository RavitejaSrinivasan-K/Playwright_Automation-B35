//ARRAY
//We can access by using index 0,1,2,3,...
//Length - 1,2,3, ...


var arr = new Array(5)

arr[0] = 10
arr[1] = 20
arr[2] = 30
arr[3] = 40
arr[4] = 50
console.log(arr)


var arr = [10, 20, 30, 40, 50, [101, "playwright", false]]
console.log(arr[0])
console.log(arr[1])
console.log(arr[4])
console.log(arr[100])  //Undefined
console.log(arr[5])
console.log(arr[5][1])


//1 PUSH

var arr = [101, 202, 303, 404]
arr.push(1, 2, "javascript", true, ["java", "selenium"])

console.log(arr)


//2 POP
arr.pop()
console.log(arr)


//3 SHIFT
var arr = [10, 20, 30, 40]

arr.shift()
console.log(arr)


//4 UNSHIFT
arr.unshift("Jagan" , "harish")
console.log(arr)



//5 REVERSE
var arr = [101, 20, "playwright" , true]

arr.reverse()
console.log(arr)



//6 SLICE - Starting index bwt (Ending index +1)

var arr = [10, 20, 30, 40, 50, 60, 70]

var s = arr.slice(2, 5)
console.log(s)
console.log(arr)



//7 JOIN
var arr = [10, 20, 30, 40]

var s = arr.join(' <--> ')

console.log(s)



//8 CONCAT
var arr1 = [1, 2, 3]
let arr2 = [4, 5, 6]
const arr3 = [7, 8, 9]

var s = arr1.concat(arr2, arr3)

console.log(s)
console.log(arr1.concat(arr2, arr3))



//9 MAP - Transformatter

var arr = [4, 9, 16, 36.786, "javascript"]

var s = arr.map(Math.sqrt)
console.log(s)


var s = arr.map(function(v){
    return v * 2
})

console.log(s)



//10 FILTER
var arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]

var s = arr.filter(function(a){
    return (a + 2 == 5 || a + 5 == 10)
})
console.log(s)

//======================================

var s = Math.max(...arr)
console.log(s)

//======================================
var s = arr.filter(function(a){
    return a % 2 !== 0
})
console.log(s)



//11 REDUCE

var arr = [10, 20, 30, 40]

var s = arr.reduce(function(a, b){
    return a + b
}, 10)

console.log(s)


//a 0 + b 10 = 10
//a 10 + b 20 = 30
//a 30 + b 30 = 60
//a 60 + b 40 = 100



//12 VALUES

var arr = [10, 20, "javascript" , true]

var s = arr.values()

for (const v of s) {
    console.log(v)
}

//10
//20
//30


//13 FOR EACH

var arr = [10, 20, "javascript" , true]

arr.forEach(function(c, i){
    console.log(c, i)
})




//14 SPLICE Staring index, Delete count, ...values

var arr = [100, 200, 300, 400, 500, 600, 700]

//remove
arr.splice(2, 3)
console.log(arr)

//update - Replace
arr.splice(1, 2, 20, 30, 40)
console.log(arr)

//add
arr.splice(3, 0, "java", "javascript")
console.log(arr)



//15 FIND
var arr = ['java' , "javascript" , 'python' , 'javascript']

var s = arr.find(function(v, i){
    return v == 'python'
})

console.log(s)



//16 FILL

var arr = [10, 20, 30, 40]

var s = arr.fill(11, 0, 3)
console.log(s)



//17 SORT
var arr = [11, 2, 9, 71, 83, 25, 18, 2]

//ASC
var asc = arr.sort(function (num1 , num2){
    return num1 - num2
})

console.log(asc)


//num1 11 - num2 2 = 9 (swap)
//num1 11 - num2 9 = 2 (swap)
//num1 11 - num2 71 = -60 (no swap) 
//num1 11 - num2 83 = -72 (no swap)
//num1 11 - num2 25 = -14 (no swap)

//num1 11 - num2 11 = 0 (no swap)

var desc = arr.sort(function (num1 , num2){
    return num2 - num1
})

console.log(desc)



