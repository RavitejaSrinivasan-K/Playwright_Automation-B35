
//ARRAY DESTRUCTURE

//1 basic
var arr = [10, 20, 30]

var [a, b, c] = arr   // [a, b, c] = [10, 20, 30]

console.log(a)
console.log(b)
console.log(c)
console.log(arr, [a,b,c])



//2 skip
var arr = [10, 20, 30, 40, 50]

var [a, b, , d, e] = arr

console.log(a)
console.log(b)
console.log(d)
console.log(e)
console.log([a, b, , d, e])


//3 rest ...

var arr = [100, 200, 300, 400, "java", "javascript", true]

var [a, b, c, d, ...e]  = arr

console.log(a)
console.log(b)
console.log(c)
console.log(d)
console.log(e)

console.log(e[1])

//4 swap

let abc = 101, xyz = "playwright";

[abc , xyz] = [xyz, abc]

console.log(abc)
console.log(xyz)



//===============================

//ARRAY - FOREACH, FOR OF, FOR LOOP

//FOR METHODS

var arr = [100, "mobile", 200, "laptops", 300, "Home appliance", "laptops"]

for(let i = 0 ; i <= arr.length-1; i++ ){  //i(7) <= 7-1 (6)
    console.log( arr[i] )
}

console.log('---===---')

for(let i = 0 ; i <= arr.length-1; i++ ){
   if( arr[i] == 'laptops' ) console.log( arr[i] )
}


console.log('----FOR OF----')

for (const ele of arr) {
    console.log(ele)
}


for (const ele of arr) {
    if( ele == 'mobile'){
    console.log(ele)
  }
}

console.log('----FOR EACH----')

arr.forEach( function(v){
    console.log(v)
})

arr.forEach( function(v){
  if( v == 'mobile'){
    console.log(v)
  }
})




//STRING

var str = "My name is Raviteja"

for(let i=0 ; i <= str.length-1 ;i++ ){
    console.log(str[i])
}


let result = '';

for(let i=0 ; i <= str.length-1 ;i++ ){
   if( str[i] !== ' '){
     result = result + str[i]
   }
}

console.log(result)


let v = ''
for (const element of str) {
   v += element
}

console.log(v)




//OBJECT 
var obj = { name : 'tej' , age : 24 , course : true }

for (const key in obj) {
    console.log(key, " = " , obj[key])
}


