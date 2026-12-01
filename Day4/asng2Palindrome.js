
function reverseString(Str){  //reverse
    let Char= Str.split("");
    let text= "";
    for (i = Char.length-1;i>=0;i--){
        text=`${text}${Char[i]}`
    }
    console.log("Reversed text:"+ text);
    return text;
}
function palindrome(str){       //Palindrome Check
   let reversed = reverseString(str);
    if(str === reversed){
        return true;
    }
    else{
        return false;
    }
}
console.log("testleaf is Palindrome?"+ palindrome("testleaf"));
console.log("level is Palindrome?"+ palindrome("level"));