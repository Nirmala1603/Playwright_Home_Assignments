//String Manipulation
function reverseString(str) {
  let text = "";
  for (let i = str.length - 1; i >= 0; i--) {
    text += str[i];
  }
  return text;
}

console.log(reverseString("testleaf")); 
console.log(reverseString("Nirmala"));