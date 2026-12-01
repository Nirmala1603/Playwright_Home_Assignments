//lenght of lastwords
function lengthOfLastWord1(str){
    let word=str.split(" ")
    let lastword=word[word.length-1]
    let length=lastword.length
    console.log("Last word: " + lastword);
    console.log("Length: " + length);
    return length;
}
console.log(lengthOfLastWord1("Hello World")); 

// Example 2: Length of last word (with trim)
function lengthOfLastWord2(s) {
    let trimWord = s.trim();                    
    let words = trimWord.split(" ");           
    let lastWord = words[words.length - 1];    
    let length = lastWord.length;              
    return length;                             
}
console.log(lengthOfLastWord2(" fly me to the moon ")); 

// Example 3: Anagram check
function isAnagram(str1, str2) {
    
    let a = str1.replace(/ /g, "").toLowerCase();
    let b = str2.replace(/ /g, "").toLowerCase();

    let sortedA = a.split("").sort().join("");
    let sortedB = b.split("").sort().join("");
    return sortedA === sortedB;
}
console.log(isAnagram("listen", "silent"));              
console.log(isAnagram("hello", "world"));  
