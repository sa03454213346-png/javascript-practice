// async await clean way he is se .
// then or .catch ki zrort nhi prte 
// await ke liye async uper function 
// hona zrori he hm await se apne functon
//  ko call krte he or async se data lete he 
//  us se or is me try catch a jata he resolve
//   hoa to try reject hoa to catch promise 
//   chaning me aek hi async await se multiple 
//   promises handle with singal error
function game(){
    return new Promise((resolve,reject)=>{
       setTimeout(() => {
        resolve("game is successfully loaded")
       }, 4000);
    })
}
async function rungame() {
    try {
        console.log("loading...")
        const data=await game();
        console.log("game is successfully run")
        console.log(`game status is: ${data}`)
    } catch (error) {
        console.log("error while loading game...")
    }
}
rungame()
