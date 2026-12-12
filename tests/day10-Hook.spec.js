

import {test} from "@playwright/test"


test("Test 1" , async () =>{
    console.log('Login')
})

test("Test 2" , async () =>{
    console.log('Search')
})

test("Test 3" , async () =>{
    console.log('Add to Cart')
})

test("Test 4" , async () =>{
    console.log('CheckOut')
})


test.beforeAll( async ({browser}) => {
    console.log("Before All")
})

test.beforeEach( async ({browser}) => {
    console.log("Before Each")
})

test.afterEach( async ({browser}) => {
    console.log("After Each")
})

test.afterAll( async ({browser}) => {
    console.log("After All")
})














