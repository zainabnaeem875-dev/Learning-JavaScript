//String Methods

//toUpperCase() method  -> converts a string to upper case letters
let str1 = "hello world"
console.log(str1.toUpperCase())

//toLowerCase() method  -> converts a string to lower case letters
let str2 = "HELLO WORLD"
console.log(str2.toLowerCase())

//trim() method  -> removes whitespace from both ends of a string
let str3 = "  hello world  "
console.log(str3.trim())

//slice() method  -> extracts a section of a string and returns it as a new string
let str4 = 'Zainab Naeem'
console.log(str4.slice(5,11))

//substring() method  -> returns a part of the string between the start and end indexes
let str5 = "JavaScript is a Programming language"
console.log(str5.substring(0,16))

//replace() method  -> replaces a specified value with another value in a string
let str6 = 'I Love Pakistan'
console.log(str6.replace("Love", "live"))

//includes() method  -> checks if a string contains a specified value and returns true or false
let str7 = "Hi! Zainab"
console.log(str7.includes("j"))

//indexOf() method  -> ya word ki stating index return karta hai
let str8 = "Hi! Zainab"
console.log(str8.indexOf(" Zainab"))

//split() method  -> ya method string ko array mein convert karta hai, aur hum specify karte hain ke kis character ke basis par split karna hai
let str9 = "Hello World"
console.log(str9.split("")) //agar hum spce dain gaya to ak word bana ga agar nai deta to har alpabet alag alag array mein convert ho ga

//concat() method  -> ya method do ya zyada strings ko jodta hai aur ek naya string return karta hai
let str10 = "hello"
let str11 = "world"
console.log(str10.concat(" ", str11)) //agar hum space dain gaya to dono word ke beech mein space aa ga agar nai deta to dono word ek sath aa ja ga

//close() method  -> ya method string ko close karta hai, aur uske baad us string ko use nahi kar sakte
// let str12 = "jannat"
// console.log(str12.close()) //ya method string ko close karta hai, aur uske baad us string ko use nahi kar sakte