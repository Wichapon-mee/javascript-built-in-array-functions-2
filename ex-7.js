function isPalindrome(string) {
  // Start coding here
  let reveredString = string.split("").reverse().join("");
  return string === reveredString;
}

//Example case
console.log(isPalindrome("reviver"));// true
console.log(isPalindrome("บวบ"));// true
console.log(isPalindrome("deliver"));// false