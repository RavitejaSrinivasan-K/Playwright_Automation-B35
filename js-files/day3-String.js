
//STRING METHODS


//SLICE -
var str = "JavaScript Programming"

console.log(str.length)

var s = str.slice(0, 11)
console.log(s)

var s = str.slice(11, 22)
console.log(s)


var s = str.slice(-22, -11)
console.log(s)


//SUB STRING
var str = "JavaScript Programming"
var s = str.substring(11, 22)
console.log(s)


var s = str.substring(-22, -11)
console.log(s)



//REPLACE 
var str = "Java Selenium , Javascript Playwright"

var s = str.replace('Java' , 'Type')
console.log(s)


//REPLACE ALL
var s = str.replaceAll('Java' , '*')
console.log(s)



//UPPERCASE 
var str = "JavaScript"
console.log(str.toUpperCase())


//LOWERCASE
var str = "pLAYwRIGHT"
console.log(str.toLowerCase())



//TRIM
var str = "   JavaScript  with  Playwright   "

console.log(str.trim())
console.log(str.trimEnd())
console.log(str.trimStart())



//CONCAT
var str1 = "JavaScript"
var str2 = "Programming"
var str3 = "Language"

console.log(str2.concat(str1, str3))



//BOOLEAN RETURN TYPE
//includes
var str = "JavaScript with Playwright"

console.log(str.includes('z'))

//starts with
console.log(str.startsWith('J'))

//ends with
console.log(str.endsWith('hT'))



//INDEX OF

var str = "JavaScript Playwright 123"

console.log(str.indexOf('a'))


//LAST INDEX OF
console.log(str.lastIndexOf('z'))


//CHAR AT
console.log(str.charAt(12))



//REPEAT
var str = "JavaScript -> "
console.log(str.repeat(3))


//SPLIT
var str = "GaneshKrishna@gmail.com"

console.log(str.split('@'))



//SEARCH
var str = "JavaScript with Playwright"

console.log(str.search('with'))


//MATCH
var str = "Java123Script456 "
console.log(str.match(/\D/g))



