
import {test} from "@playwright/test"


test.describe('Login Functionality' , async () => {
    
test("Test 1" , async () =>{
    console.log('Login with valid')
})

test("Test 2" , async () =>{
    console.log('Login with Invalid')
})

})


test.describe.parallel('Search Functionality' , async ()=>{

test("Test 3" , async () =>{
    console.log('Search with Valid')
})

test("Test 4" , async () =>{
    console.log('Search with Invalid')
})

})


















