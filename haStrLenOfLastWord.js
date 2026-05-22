//Given a string s consisting of words and spaces, return the length of the last word in the string.
//Example 1 & 2
function lengthOfLastWord(sentance){
    let s=sentance.trim()
    let word=s.split(" ")
    console.log("The last word is \""+word[word.length-1]+"\" and its length is "+word[word.length-1].length)
}
lengthOfLastWord("Hellow World")
lengthOfLastWord( "  fly me   to   the moon  ")

