//Arrays
let arr=[1,2,'a','A',"Hi",, ,null]
console.log(arr)
// 1 Use push() to add elements into an array
arr.push("Vai")
console.log("Push : ")
console.log(arr)
// 2 Use pop() to remove the last element
arr.pop()
console.log("Pop : ")
console.log(arr)
// 3 Use shift() to remove the first element
arr.shift()
console.log("Shift : ")
console.log(arr)
// 4 Use unshift() to add an element at the beginning
arr.unshift("hello")
console.log("Unshift : ")
console.log(arr)
// 5 Use includes() to check whether an element exists
console.log("Included : "+arr.includes("Hi"))
// 6 Use indexOf() to find the position of an element
console.log("IndexOf : "+arr.indexOf("Hi"))
// 7 Use join() to convert array into string
console.log("Join : "+arr.join(" | "))
// 8 Use reverse() to reverse the array
arr.reverse()
console.log("reverse : ")
console.log(arr)
// 9 Use sort() to sort the array
arr.sort()
console.log("sort : ")
console.log(arr)