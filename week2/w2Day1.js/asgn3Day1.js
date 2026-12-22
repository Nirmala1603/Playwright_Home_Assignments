
// Callbacks 
let browser="Chrome"
function checkBrowserVersion(callback){
    setTimeout(function(){
      callback(browser)
    }, 2000)
   
}
function showVersion(browserName) {
  console.log("Browser: " + browserName);
}

checkBrowserVersion(showVersion);