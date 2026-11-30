// <!-- actual code call stack me run hota he
//  .javascript aek time  me aek hi kam krta 
//  he code run krta he agr code me kuch aesa 
//  a gya ke jha browser se data fetch krna pr 
//  jae ya database se koi information lene pr 
//  jae to wo kam browser ke handover kr deta he
//   khud code ko run krta rehta he fetch ka wait
//    nhi krta jb wo kam browser kr deta he to use 
//    callback que me store kr deta he event lop check
//     krta rehta he kia callstack khali to nhi jese 
//     use call stack khali milta he wo callback se utha 
//     ke call stack me dal deta he or finaly wo bi run ho 
//     jata he without js pause or freeze ye smjh lage mujhe -->
// JavaScript khud = synchronous + single-threaded 
// (sirf call stack, ek kaam at a time).
// Async = environment ka tohfa — browser/Node ki 
// Web APIs slow kaam handle karti hain,
//  callback/microtask queue mein result rakhti hain,
//   aur event loop stack khali hone par unhe chalata hai.
// Isliye JS single-threaded hote hue bhi non-blocking
//  hai — kyunki async JS ka nahi, uske around
//   ke environment ka kaam hai.

function c() {
    let counter=1;
    return function () {
        counter ++;
        return counter;

    }
}
let increment=c()
console.log(increment())
console.log(increment())
console.log(increment())

function greet(){
  console.log("hello from me")
}  
function about(name,age) {
    console.log(`name is ${name}, and age is ${age}`)
}

console.log("i pass greet to settime out and it execut after some delay")
setTimeout(() => {
    greet()
}, 4000);
about("sajjad",18)