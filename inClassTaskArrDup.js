//print duplicate values in array
//using nested for loop
// let arr = [56, 78, 90, 23, 90, 76, 43, 56];
// for(let i=0;i<arr.length;i++){
//     for(let j=i+1;j<arr.length;j++){
//         if(arr[i]===arr[j]){
//             console.log(arr[i])
//         }    
//     }
// }
//using sort()
let arr = [56, 78, 90, 23, 90, 76, 43, 56];
arr.sort()
console.log(arr)
for(let i=0;i<arr.length;i++){

        if(arr[i]===arr[i+1]){
            console.log(arr[i])
        }    
    
}