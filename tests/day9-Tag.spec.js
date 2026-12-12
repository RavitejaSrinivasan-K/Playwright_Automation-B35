

import {test, expect} from "@playwright/test"


test("Test 1" , {tag : "@smoke"},async () => {
    console.log("SMOKE")
})

test("Test 2" , {tag : "@sanity"}, async () => {
    console.log("SANITY")
})

test("Test 3  @reg" , async () => {
    console.log("REG")
})


test("Test 4", {tag : "@smoke@sanity"} , async () => {
    console.log("SMOKE and SANITY")
})

test("Test 5" , {tag : "@sanity@reg"}, async () => {
    console.log("SANITY and REG")
})

test("Test 6 @smoke@reg" , async () => {
    console.log("SMOKE and REG")
})


/*
 * npx playwright test day9-Tag.spec.js --grep "@smoke"
 * 
 * npx playwright test day9-Tag.spec.js --grep "@smoke" --grep-invert "@sanity"
 * 
 * npx playwright test day9-Tag.spec.js --grep "Test 4 | Test 2"
 */











