// // Promise
// const s=new Promise((resolve,reject)=>{
//     setTimeout(()=>{

//         let success=true
//         if (success) {
//             resolve("succesfully executed")
//         }else{
//             reject("opps")
//         }
//     },2000)
// })
// s.then((value)=>{
//     console.log(value)
// }
// )
// s.catch((error)=>{
//     console.log(error)
// })
// multiple promise and promise chain
function check1() {
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{

        let success=true
        if (success) {
            resolve("check1 is passed")
        }else{
            reject("opps")
        }
    },2000)
})
}
function check2(pre) {
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{

        let success=true
        if (success) {
            resolve(pre+"check2 is passed")
        }else{
            reject("opps")
        }
    },2000)
})
}
function check3(prev) {
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{

        let success=true
        if (success) {
            resolve(prev+"check3 is passed")
        }else{
            reject("opps")
        }
    },2000)
})
}

check1()
 .then((result1) => check2(result1))
 .then((result2) => check3(result2))
 .then((total) => {
    console.log(total)
 })
 .catch((error) => console.log(error))