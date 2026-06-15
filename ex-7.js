function isPalindrome(string) {
  // Start coding here
  console.log(string)
  let word = string.split("")
  console.log(word)
  let reverseWord = word.reverse().join("")
  console.log(reverseWord)
  if(string === reverseWord){
    return true
  }else if (word !== reverseWord){
    return false
  }
  
}

//Example case
console.log(isPalindrome("reviver"));// true
console.log(isPalindrome("บวบ"));// true
console.log(isPalindrome("deliver"));// false