//anagram
function isAnagram(str1,str2){
    let trim1=str1.trim()
    let trim2=str2.trim()
    let case1=trim1.toLowerCase()
    let case2=trim2.toLowerCase()
    let sort1=case1.split('').sort().join("")
    let sort2=case2.split('').sort().join("")
    console.log(sort1)
    console.log(sort2)
    if(sort1===sort2){
        console.log(true)
    }
    else{
        console.log(false)
    }
}
isAnagram('Listen', 'silent')
isAnagram('hello', 'world') 