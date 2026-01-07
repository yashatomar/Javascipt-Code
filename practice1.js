//write a code to reverse a string
//given string ="hello to javascript"
//output = javascript to hello

let str = "hello to javascript"
console.log(str)

console.log(str.length)

let reverse = str.split(" ").reverse().join(" ")
console.log(reverse)

//write a code to add infront of array
//given arr= [10,15,20,60]
//output =[5,10,15,20,60]

let arr= [10,15,20,60]
arr.unshift(5)
console.log(arr)
