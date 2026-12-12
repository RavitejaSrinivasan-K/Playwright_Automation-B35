
/**
 * PROMISE is an OBJECT in JavaScript. 
 * Using a promise we can handle Asynchronous Opertaions.
 * Example : API Calls, File Loading, Time Delay actions.
 * 
 * It has 3 states: 
 * 1. Resolve - Success
 * 2. Reject - Failure
 * 3. Pending - Default
 * 
 */


//APPRAOCH -1
let prom1 = new Promise((resolve, reject)=>{

    let payment = false

    if(payment){
        resolve("I got payment")
    }else{
        reject("Sorry due to network issue")
    }

})


// console.log(prom1)

prom1.then((res) => console.log(res))
.catch((er)=> console.log(er))
.finally(()=> console.log("This is Finally..."))



//APPROACH - 2
let prom2 = new Promise((resolve, reject)=>{

    let payment = true

    if(payment){
        resolve()
    }else{
        reject()
    }

})

prom2.then(() => console.log("Thank you for sent money"))
.catch(()=> console.log("I did not get any money"))
.finally(()=> console.log("Finally..."))





/**
 * ASYNC - It will make a function return a Promise.
 * AWAIT - It will pause the execution until a Promise is Resolve or Reject.
 */


async function fetchData(){

    return new Promise((resolve, reject)=>{

        setTimeout(()=>{
            resolve("Hi Async!") , 
            reject(new Error("Due to timing issue!"))
        }, 5000)
    })
}

// console.log(fetchData())



async function display(){

    console.log("Morning")

    try{
        const data = await fetchData()
        console.log(data)
    }catch(err){
        console.log(err)
    }

    console.log("Bye!!")
}


display()



//PROMISE ALL
await Promise.all([
    Promise.resolve("Start") , 
    Promise.reject('Middle') ,
    Promise.resolve('End')
]).then((res) => console.log(res)).catch((er) => console.log(er))




//PROMISE ALL SETTLED
Promise.allSettled([
    Promise.resolve("Morning") , 
    Promise.reject('Evening') ,
]).then((res) => console.log(res)).catch((er) => console.log(er))




//PROMISE RACE
Promise.race([
    new Promise((res , rej) => setTimeout(rej, 1500, "First")) ,
     new Promise((res , rej) => setTimeout(rej, 1000, "Second")) , 
      new Promise((res , rej) => setTimeout(rej, 1000, "Third"))
]).then((res) => console.log(res)).catch((er) => console.log(er))


