function doSomething(){
    console.log("Doing something...");
}
setTimeout(doSomething, 3000);

setTimeout(function(){
    console.log("Doing something after 5 seconds...");
}, 5000);
setTimeout(() => {
    console.log("Doing something after 7 seconds...");
}, 7000);
console.log("End of timeout.js");