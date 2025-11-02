// var x = 10;
// {
//     var x = 20;
//     console.log(x);
// }
// console.log(x)

//output will be 20 and 20 because x will be reassigned as var is global variable
//but if we used let it will be 20 and 10 because let is block scoped

//--------------

// console.log(+true) //1
// console.log(+false) //0
// console.log(+"123") //123
// console.log(+null) //0
// console.log(+undefined) //NaN (undefined means value is not assigned, so it cannot be converted to a number, so not a number)
// console.log(+[]) //0 (+[] = "" = 0)
// console.log(+{}) //NaN +{} → Try to convert the object into a primitive value (like a number).

//LOGIC : When you put a + in front of a value in JavaScript (like +true), it tries to convert it to a number.

//for object :  First, JavaScript tries to call {}.valueOf() → still gives {}.
// Then it tries {}.toString() → returns "[object Object]" (a string).
//  Now it tries to convert the string "[object Object]" to a number.
// This fails, so the result is NaN (Not a Number).

//----------------------------------

// let x= 1 
// x = x++
// console.log(x)

//output will be 1 because x++ returns the value of x before incrementing it, so x remains 1, x== is post-increment operator
// If you want to increment x and get the new value, you can use ++x instead.

//------------------------------------

// console.log(1 + 2 + "3")// 1+2 =3, 3+ "3" = "33"
// console.log("1"+ 2 + 3) // "1" + 2 = "12", "12" + 3 = "123"
// console.log(1 + "2" + 3)// 1 + "2" = "12", "12" + 3 = "123"

//-------------------------------------

// let nums = [1,2,3,4]
// delete nums[2];
// console.log(nums) // [1, 2, <1 empty item>, 4]
// console.log(nums.length) // 4
// The delete operator removes a property from an object, but it does not change the length of the array.
// So, nums[2] is deleted, but the length of the array remains the same.
// If you want to remove an element and change the length of the array, you can use splice() method.
//nums.splice(2, 1); // removes 1 element at index 2.

//-------------------------------------

// const [x,y = 5] = [10]
// console.log(x+y) // 15
// In this code, x is assigned the value 10 from the array [10], and y is assigned the default value of 5 because there is no second element in the array.

// const [x, y = 5] = [10, 20];
// console.log(x + y); // 30
// In this code, x is assigned the value 10 from the array [10, 20], and y is assigned the value 20 from the array.
// If you had only one value in the array, like [10], then y would take the default value of 5.
//Even though y = 5 is written as a default, it only gets used if the second value is undefined.

// const [x, y = 5] = [];
// console.log(x + y); // NaN
// In this case, x is undefined because there are no values in the array, and y takes the default value of 5.
// So, when you add x (undefined) and y (5), the result is NaN (Not a Number) because you can't add undefined to a number.

//-------------------------------------

// let x = [20,1,3].sort()
// console.log(x) // [1, 20, 3]
// The sort() method sorts the elements of an array in place and returns the sorted array.
// By default, the sort() method sorts the elements as strings in alphabetical order.
// In this case, the numbers are converted to strings and sorted lexicographically (dictionary order).
// If you want to sort numbers in ascending order, you can provide a compare function to the sort() method:
// let y = [20, 1, 3].sort((a, b) => a - b);
// console.log(y) // [1, 3, 20]
// This compare function subtracts b from a, which sorts the numbers in ascending order.

//-------------------------------------

// {
//     var a = 1;
//     let b = 2;
//     const c= 3;
// }

// console.log(a,b,c); // 1, ReferenceError: b is not defined, ReferenceError: c is not defined
// In this code, 'a' is declared with 'var', which is function-scoped or globally scoped.
// 'b' is declared with 'let', which is block-scoped, so it is not accessible outside the block where it was defined.
// 'c' is declared with 'const', which is also block-scoped, so it is not accessible outside the block where it was defined.
// If you try to access 'b' or 'c' outside the block, you will get a ReferenceError because they are not defined in that scope.

//-------------------------------------

//console.log (5 && 0 || 7) // 7
// In this expression, the logical AND (&&) operator is evaluated first.
// 5 && 0 evaluates to 0 because 0 is falsy.
// Then, the logical OR (||) operator is evaluated.
// 0 || 7 evaluates to 7 because 7 is truthy.

// console.log(5 || 6 || 7) // 5
// In this expression, the logical OR (||) operator is evaluated.
// 5 is truthy, so the expression evaluates to 5 without checking the other values.

// console.log(0|| 9 || 8) // 9
// In this expression, the logical OR (||) operator is evaluated.
// 0 is falsy, so it moves to the next value, which is 9 (truthy).

// console.log(0 && 9 && 8) // 0
// In this expression, the logical AND (&&) operator is evaluated.
// 0 is falsy, so the expression evaluates to 0 without checking the other values.
// The logical AND (&&) operator returns the first falsy value it encounters or the last truthy value if all are truthy.

// console.log(5 && 6 && 7) // 7
// In this expression, the logical AND (&&) operator is evaluated.
// 5 is truthy, so it moves to the next value, which is 6 (truthy), and then to 7 (truthy).
// Since all values are truthy, the expression evaluates to the last value, which is 7.

//-------------------------

// let arr = [1,2,3]
// console.log(arr instanceof Array) // true
// console.log(arr instanceof Object) // true
// console.log(arr instanceof String) // false
// console.log(arr instanceof Number) // false
// console.log(arr instanceof Function) // false
// The instanceof operator checks if an object is an instance of a specific constructor function.
// In this case, arr is an instance of Array and Object, but not String, Number, or Function.
// This is because arrays are a special type of object in JavaScript, and they inherit from the Array prototype.
// So, arr instanceof Array returns true, and arr instanceof Object returns true.
// However, arr is not an instance of String, Number, or Function, so those checks return false.

//-------------------------

// let arr = [1,2,3]
// console.log(arr[10]) // undefined
// In JavaScript, if you try to access an index in an array that doesn't exist (like arr[10] when the array only has 3 elements),
// it returns undefined. This is because JavaScript arrays are sparse, meaning they can have "holes" where no value is assigned.
// The length of the array remains the same, so arr.length will still return 3.

//------------------------------

// let prtk = "sjsh"
// console.log(prtk instanceof String) // false
// console.log( prtk instanceof Object) // false
// console.log(prtk instanceof Number) // false
// The output will be false for all three checks.
// In JavaScript, when you create a string using a primitive value (like "sjsh"), it is not an instance of the String object.
// The instanceof operator checks if an object is an instance of a specific constructor function.
// In this case, prtk is a primitive string, not an object created by the String constructor.

// let prtk = new String("sjsh");

// console.log(prtk instanceof String);  // true
// console.log(prtk instanceof Object);  // true
// console.log(prtk instanceof Number);  // false
// In this case, prtk is created using the String constructor, so it is an instance of the String object.
// The instanceof operator checks if prtk is an instance of String, which it is, so it returns true.

//------------------------------

// if([]){
//     console.log(true) //true
// }
// In JavaScript, an empty array ([]) is considered a truthy value.
// When you use an empty array in a conditional statement (like if([])), it evaluates to true.

//-------------------------------

// console.log("2" > "10")// true
// In JavaScript, when comparing strings, it compares them lexicographically (like in a dictionary).
// So, "2" is greater than "10" because it compares the first character of each string.
// console.log("2" < "10")// false
// console.log("2" > 10) // false
// When comparing a string and a number, JavaScript converts the string to a number.
// 

//-------------------------------

//console.log(0.1 + 0.2 === 0.3) // false
// In JavaScript, floating-point arithmetic can lead to precision issues.
// 0.1 + 0.2 results in a value that is very close to, but not exactly, 0.3 due to how numbers are represented in binary.
// console.log(Math.abs((0.1 + 0.2) - 0.3) < Number.EPSILON); // true
//console.log(Number.EPSILON); // 0.000000000000000222...
// This code checks if the absolute difference between (0.1 + 0.2) and 0.3 is less than a small value called Number.EPSILON,
// which represents the smallest difference between two representable numbers.

//--------------------------------

// console.log(1+false) // 1 + 0 = 1
// console.log(1+true) // 1 + 1 = 2
// console.log(1+"true") // "1true"
// console.log(1-false) // 1 - 0 = 1
// console.log(1-null) // 1 - 0 = 1
// console.log(1-undefined) // NaN
// console.log(1+"") // "1"
// console.log(1 + [1]) // If you add a number and an array, JavaScript tries to convert the array to a string.
// console.log(1 + [1, 2]) // If you add a number and an array with multiple elements, JavaScript converts the array to a string.
// console.log(1+[]) // "1"
// console.log(1+{}) // "1[object Object]"

//---------------------------------

// const arr1 = [1, 2, 3];
// const str = "1,2,3"
// console.log(arr1 == str); // true
// In JavaScript, when you compare an array and a string using ==, it tries to convert the array to a string.
// The array [1, 2, 3] is converted to the string "1,2,3", so the comparison is true.
//console.log(arr1 === str); // false
// The === operator checks for both value and type, so it returns false because arr1 is an array and str is a string.

//----------------------------------

// console.log("5" == 5); // true
// In JavaScript, when you use the == operator, it performs type coercion.
// It converts the string "5" to a number before comparing it with the number 5, so the comparison is true.

//----------------------------------

// let x = 10;
// {
//     let x = 20;
// }
// console.log(x); // 10
// In this code, the first x is declared with let, which is block-scoped.
// The second x inside the block is also declared with let, creating a new variable that is only accessible within that block.
// When you log x outside the block, it refers to the first x, which is 10.

//---------------------------------

// var x = 10;
// {
//     var x = 20;
//     console.log(x); // 20
// }
// console.log(x); // 20
// In this code, the first x is declared with var, which is function-scoped or globally scoped.
// The second x inside the block is also declared with var, which means it refers to the same variable.
// When you log x inside the block, it prints 20 because the second x reassigns the value of the first x.

//--------------------------------

// console.log(NaN == NaN); // false
// In JavaScript, NaN (Not a Number) is not equal to anything, including itself.
// This is because NaN represents a value that is not a valid number, and JavaScript uses the IEEE 754 standard for floating-point arithmetic,
// which defines NaN as a value that is not equal to any other value, including itself.
// console.log(NaN === NaN); // false
// The === operator checks for both value and type, and since NaN is not equal to itself, it returns false as well.

//---------------------------------

// console.log(x) // undefined
// var x = "Hello";
// console.log(x) //"Hello"

// In this code, the first console.log(x) is executed before the variable x is assigned a value.
// In JavaScript, variable declarations using var are hoisted to the top of their scope, but the assignment happens at the line where it is defined.
// So, when you try to log x before the assignment, it returns undefined.
// After the assignment, when you log x again, it prints "Hello" because now x has been assigned that value.
// This behavior is known as "hoisting" in JavaScript, where variable declarations are moved to the top of their scope during the compilation phase.


//---------------------------------

//console.log(10+2*3) // 16
// In this expression, JavaScript follows the order of operations (also known as operator precedence).
// The multiplication operator (*) has a higher precedence than the addition operator (+).

//-----------------------------------

//console.log([1,2,3] + [4,5,6]); // "1,2,34,5,6"
// In this code, when you use the + operator with two arrays, JavaScript converts each array to a string.
// The first array [1, 2, 3] is converted to the string "1,2,3", and the second array [4, 5, 6] is converted to the string "4,5,6".
// Then, it concatenates these two strings together, resulting in "1,2,34,5,6".

//-------------------------------------

// console.log(+true) // 1
// console.log(!"sai") // It will return false because the string "sai" is truthy, and the ! operator negates it.
// console.log(!"") // It will return true because an empty string is falsy, and the ! operator negates it.
// console.log(!0) // true
// console.log(!1) // false
// console.log(!null) // true
// console.log(!undefined) // It will return true because undefined is falsy, and the ! operator negates it.
// console.log(![]) // It will return false because an empty array is truthy, and the ! operator negates it.
// console.log(!{}) // It will return false because an empty object is truthy, and the ! operator negates it.
// console.log(!NaN) // It will return true because NaN (Not a Number) is falsy, and the ! operator negates it.

//---------------------------------------

// console.log([] + []); // "" Because both arrays are empty, they are converted to empty strings and concatenated.
// console.log([1] + []); // "1" // The first array [1] is converted to the string "1", and the second array is empty, so the result is "1".
// console.log([1] + "abc"); // "1abc"

//---------------------------------------

// function getAge(...args) {
//     console.log(typeof args); // "object"
// }

// getAge(21)
// getAge(21, 22, 23, 24, 25);

// In JavaScript, the rest parameter syntax (...) allows you to represent an indefinite number of arguments as an array.
// When you use ...args in a function parameter, it collects all the arguments passed to the function into an array named args.
// The typeof operator returns the type of the value, and in this case, args is an array, which is an object in JavaScript.
// Therefore, typeof args will return "object" because arrays are a type of object in JavaScript.

//---------------------------------------

// const obj = {
//     a: "one",
//     b: "two",
//     a: "three",
// };
// console.log(obj) // { a: 'three', b: 'two' }
// In JavaScript, when you define an object with duplicate keys, the last value assigned to that key will overwrite any previous values.
// In this case, the key 'a' is defined twice: first with the value "one" and then with the value "three".

//--------------------------------------

// var z= 1, y = z = typeof y 
// console.log(y) // "undefined"
// console.log(z) // "undefined"
// The output will be "undefined" for both y and z.
// This is because of the order of operations and how the typeof operator works in JavaScript.
// The typeof operator returns the type of a variable, and if the variable has not been declared yet, it returns "undefined".
// So, typeof y returns "undefined", and that value is assigned to y.

//---------------------------------------

// console.log("1" - - "1"); // 2
// In this expression, JavaScript performs type coercion.
// The string "1" is converted to a number, and the minus operator (-) is applied.
// The expression becomes 1 - -1, which is equivalent to 1 + 1, resulting in 2.


//--------------------------------------

// console.log(false || null || "Hello") // "Hello"
// In this expression, JavaScript evaluates the logical OR (||) operator.
// The first value is false, which is falsy, so it moves to the next value, which is null (also falsy).
// The next value is "Hello", which is truthy, so the expression evaluates to "Hello".
// console.log(false && null && "Hello") // false
// In this expression, JavaScript evaluates the logical AND (&&) operator.
// The first value is false, which is falsy, so the expression evaluates to false without checking the other values.

//---------------------------------------

// const x = [1];
// const y = [1];
// console.log(x+y); // "11"
// In this code, both x and y are arrays containing the same value (1).
// When you use the + operator with two arrays, JavaScript converts each array to a string.
// The first array [1] is converted to the string "1", and the second array [1] is also converted to the string "1".

//----------------------------------------

// const x = [1,2]
// const y = "1,2"
// console.log(x==y); // true
// In this code, the array x is compared to the string y using the == operator.
// When you use the == operator, JavaScript performs type coercion.
// The array [1, 2] is converted to the string "1,2" before the comparison.
// Since both values are now the same string, the comparison returns true.

//-----------------------------------------

// const numbers = [1,2,3,4,5]
// const [x, ...y] = numbers;
// console.log(x,y) // x will be 1 (the first element of the array), and y will be [2, 3, 4, 5] (the rest of the elements in the array).
// In this code, the spread operator (...) is used to collect the remaining elements of the array into a new array y.

//------------------------------------------

// const str = "abc" + + "def"
// console.log(str) // "abcNaN"
// In this code, the expression "abc" + + "def" is evaluated.
// The + operator before "def" tries to convert the string "def" to a number.
// Since "def" cannot be converted to a valid number, it results in NaN (Not a Number).

//-----------------------------------------

// let newlist = [1].push(2);
// console.log(newlist.push(3)) // TypeError: newlist.push is not a function
// In this code, the push method is called on the result of [1].push(2).
// The push method returns the new length of the array after adding the element, which is a number (in this case, 2).
// So, newlist is assigned the value 2, which is a number.
// When you try to call push on a number (newlist.push(3)), it results in a TypeError because numbers do not have a push method.

// let newlist = [1];
// newlist.push(2);  
// console.log(newlist);    // now [1, 2]
// newlist.push(3); 
// console.log(newlist)     // now [1, 2, 3]

//if you assign and variable to the result of push, it will be a number, not an array.
//if you do it in different line then it will be an array

//-----------------------------------------

// let nums = [1,2,3,4,5];
// delete nums[2];
// console.log(nums); // [1, 2, <1 empty item>, 4, 5]
// console.log(nums.length); // 5
// The delete operator removes the element at index 2, but it does not change the length of the array.
// The array still has a length of 5, but the element at index 2 is now empty.

//-----------------------------------------

// console.log(0||1)// 1
// console.log(1||2)// 1
// console.log(0&&1)// 0
// console.log(1&&2)// 2

//---------------------------------------------

// let num = 0;
// console.log(num++); // 0
// console.log(++num) // 2
// console.log(num); // 2
// In this code, num is initially set to 0.
// The first console.log(num++) prints the current value of num (which is 0) and then increments num by 1.
// The second console.log(++num) increments num by 1 first (making it 2) and then prints the new value of num.
// The final console.log(num) prints the current value of num, which is now 2.

//----------------------------------------------

// console.log(5<8>2) // false
// console.log(1>19<2) //true
// In JavaScript, the comparison operators are evaluated from left to right.
// So, in the first expression, 5 < 8 evaluates to true (which is 1 in JavaScript), and then 1 > 2 evaluates to false.
// In the second expression, 1 > 19 evaluates to false (which is 0 in JavaScript), and then 0 < 2 evaluates to true.

//----------------------------------------------

// setTimeout(() => {
//     console.log("timeout 1")
// },0)

// Promise.resolve().then(() => {
//     console.log("promise1")
// })

// setTimeout(() => {
//     console.log("timeout 2")
// },0)

// Promise.resolve().then(() => {
//     console.log("promise2")
// })
// In this code, the output will be:
// promise1, promise2, timeout 1, timeout 2
// This is because promises are resolved before the event loop processes the next tick, which includes setTimeout callbacks.
// The event loop processes the microtasks (like promises) before the macrotasks (like setTimeout).
// So, the promises are executed first, followed by the setTimeout callbacks in the order they were added to the event loop.
// This is a fundamental concept in JavaScript's event loop and asynchronous programming.(promise in microtask queue and setTimeout in macrotask queue)

//----------------------------------------------

// list1 = [1,2,3]
// list2 = list1
// list2.append(4)
// print(list1) //in python it will print [1, 2, 3, 4]
// In Python, when you assign list2 = list1, both variables point to the same list object in memory.
//but in JavaScript, it will not work like this because JavaScript does not have a built-in append method for arrays.

//----------------------------------------------

// console.log(data())
// var data = function(){
//     return 1;
// }
// In this code, the variable data is declared but not initialized before the function call.
// When you try to call data() before it is assigned a value, it results in a TypeError because data is undefined at that point.

//---------------------------------------------

// const arr = [1,2,3]
// arr[5] = 6
// console.log(arr.length) // 6
// console.log(arr) // [1, 2, 3, <2 empty items>, 6]
// In this code, you are assigning a value to an index (5) that is beyond the current length of the array.
// JavaScript allows you to do this, and it will create "holes" in the array.
// The length of the array is updated to 6, but the elements at indices 3 and 4 are empty.

//--------------------------------------------

// const obj = {a:1};
// obj.a  = 2;
// console.log(obj)
// In this code, you are updating the value of the property 'a' in the object obj.
// The object obj is initially defined with a property 'a' set to 1.
// Then, you change the value of 'a' to 2.
// When you log obj, it will show { a: 2 } because the value of 'a' has been updated.

//-----------------------------------------------

// let x = {
//     a: undefined,
//     b: null
// }
// console.log(JSON.stringify(x)) // {"a":null,"b":null}
// In this code, you are using JSON.stringify to convert the object x into a JSON string.
// The JSON.stringify method converts the object into a JSON string representation.
// In JSON, undefined values are not included, so the property 'a' is omitted.
// However, null values are included, so the property 'b' is represented as "b": null in the JSON string.

//-----------------------------------------------

// console.log(true + 1) // 2
// console.log(true + "1") // "true1"
//Because in the first case, true is converted to 1 (as a number) and added to 1, resulting in 2.
// In the second case, true is converted to "true" (as a string) and concatenated with "1", resulting in "true1".

//-----------------------------------------------

// const str = "hello"
// str.data = "value"
// console.log(str.data) // undefined
// In this code, you are trying to add a property 'data' to the string str.
// However, strings in JavaScript are immutable, meaning you cannot add properties to them like you can with objects.
// When you try to access str.data, it returns undefined because the property 'data' was not added to the string.

//-----------------------------------------------

// const s1 = "hello"
// const s2 = new String("hello")
// console.log(s1 === s2) // false
// console.log(s1 == s2) // true
// In this code, s1 is a primitive string, while s2 is an object created using the String constructor.
// When you use the === operator, it checks for both value and type, so it returns false because s1 is a primitive string and s2 is an object.
// When you use the == operator, it performs type coercion and converts s2 to a primitive string before comparing, so it returns true.

//-----------------------------------------------

// console.log(Boolean({}));//true
// console.log(Boolean([]));//true
// console.log(Boolean("")); // false
// Boolean(new Boolean(false)); // true
// In JavaScript, an empty object ({}) and an empty array ([]) are both considered truthy values.
// An empty string ("") is considered falsy, so Boolean("") returns false.
// The Boolean constructor creates a Boolean object, and when you create a new Boolean object with false, it is still considered truthy.
// So, Boolean(new Boolean(false)) returns true because the Boolean object itself is truthy, even though its value is false.

//-----------------------------------------------

// console.log([] == ![])//true
// In this expression, the left side is an empty array ([]) and the right side is the negation of an empty array (![]).
// The empty array is truthy, so ![] evaluates to false.
// When you compare an empty array with false using ==, JavaScript performs type coercion.
// The empty array is converted to a string, which is an empty string (""), and false is also converted to a string.
// So, the comparison becomes "" == false, which is true because both are considered falsy values in JavaScript.
//Empty string is equal to false in JavaScript when using == operator due to type coercion.

//------------------------------------------------

// console.log([] == 0) // true
// console.log([0] == [0]) // false
// In the first expression, the empty array ([]) is compared to the number 0 using the == operator.
// When you compare an array with a number, JavaScript converts the array to a string.
// The empty array is converted to an empty string (""), and then the empty string is converted to the number 0.
// So, the comparison becomes "" == 0, which is true because both are considered falsy values in JavaScript.
// In the second expression, [0] is an array containing a single element 0, and it is compared to another array [0].
// When you compare two arrays using ==, JavaScript checks if they are the same object in memory.
// Since they are two different array objects, the comparison returns false.

//-------------------------------------------------

// const x = "he".split(",")
// const y = ["h", "e"]
// console.log(x===y) // false
// console.log(x==y) // false
// In this code, x is created by splitting the string "he" using a comma (",") as the separator.
// Since there is no comma in the string "he", the split method returns an array containing the entire string as a single element: ["he"].
// On the other hand, y is an array containing two separate elements: ["h", "e"].
// When you compare x and y using both === and ==, they are not the same because they are two different arrays with different contents.

//-------------------------------------------------

// let x = "5"
// let y = true
// console.log(x-y) // 4
// In this code, x is a string with the value "5", and y is a boolean with the value true.
// When you perform the subtraction operation (x - y), JavaScript performs type coercion.
// The string "5" is converted to a number (5), and the boolean true is converted to a number (1).

//---------------------------------------------------

// typeof NaN // "number"
// typeof function() {} // "function"
// typeof null // "object" (this is a known quirk in JavaScript, where null is considered an object type)
// typeof undefined /// "undefined"

//-----------------------------------------------

// let x = 123
// let y = new Number(123)
// console.log(x === y) // false
// console.log(x == y) // true
// In this code, x is a primitive number, while y is an object created using the Number constructor.
// When you use the === operator, it checks for both value and type, so it returns false because x is a primitive number and y is an object.
// When you use the == operator, it performs type coercion and converts y to a primitive number before comparing, so it returns true.

//----------------------------------------------

// console.log(+true)
// console.log(+false)
// console.log(+null)
// console.log(+undefined)
// console.log(+[])
// console.log(+{})
// The + operator in front of a value tries to convert it to a number.
// +true converts to 1, +false converts to 0, +null converts to 0, +undefined results in NaN (Not a Number),
// +[] (an empty array) converts to 0, and +{} (an empty object) results in NaN because objects cannot be directly converted to numbers.

//----------------------------------------------

// console.log(1)
// setTimeout(() => {
//     console.log(2)
// },0)
// console.log(3)
// In this code, the output will be:
// 1, 3, 2, because the setTimeout function is asynchronous and will be executed after the current call stack is cleared.
// The console.log(1) is executed first, then console.log(3) is executed, and finally the callback function inside setTimeout is executed, printing 2.

//-----------------------------------------------

//console.log(1 -"2" +3)// 2
// In this expression, JavaScript performs type coercion.
// The string "2" is converted to a number (2), and the subtraction operation (1 - 2) is performed first, resulting in -1.

//------------------------------------------------

// console.log(!!{}) // true
// console.log(!![]) // true
// console.log(!!"") // false
// console.log(!!0) // false
// console.log(!!1) // true
// console.log(!!null) // false
// console.log(!!undefined) // false
// The double negation ( !! ) is used to convert a value to its boolean equivalent.
// In JavaScript, empty objects ({}) and empty arrays ([]) are considered truthy values, so !!{} and !![] return true.

//------------------------------------------------

// console.log(1||2&&3) // 1
// In this expression, the logical AND (&&) operator has a higher precedence than the logical OR (||) operator.
// So, the expression is evaluated as 1 || (2 && 3).
// The logical AND (2 && 3) evaluates to 3 because both 2 and 3 are truthy values.
// Then, the logical OR (1 || 3) evaluates to 1 because 1 is truthy, so the final result is 1.

//-----------------------------------------------

// let arr = [1,2]

// for (var i = 0; i < arr.length; i++) {
//     setTimeout(() => {
//         console.log(i); 
//     }, 1000);
// }
// In this code, the output will be 2 printed two times after 1 second.
// This happens because the variable i is declared with var, which has function scope.
// By the time the setTimeout callback is executed, the loop has completed, and i has a value of 3.
// To fix this and get the expected output of 0, 1, 2, you can use let instead of var, which has block scope:

//-------------------------------------------------

// const x = "10"
// console.log(x++) // TypeError: Invalid left-hand side expression in postfix operation
//Assignment to a constant variable (x) is not allowed in JavaScript.

// let y = "10"
// console.log(++y) // 11
// console.log(y++) // 11

//-----------------------------------------------

// const arr = [1,2,3,4]
// console.log(1 in arr) // true
// console.log(2 in arr) // true
// console.log(4 in arr) // false

// The in operator checks if a property exists in an object or an array.
// In this case, it checks if the indices 1, 2, and 4 exist in the array arr.

//------------------------------------------------

// let x = "8"
// let a = 1
// console.log(x + a + 1) // "811"
// In this code, the variable x is a string with the value "8", and a is a number with the value 1.
// When you use the + operator with a string and a number, JavaScript performs type coercion.
// The string "8" is concatenated with the number 1, resulting in the string "81".

//-------------------------------------------------

// let obj  = { age: 24}
// let {age: userage} = obj; 
// console.log(age) // ReferenceError: age is not defined
// console.log(userage) // 24
// In this code, you are using destructuring assignment to extract the value of the property 'age' from the object obj.
// The line let {age: userage} = obj; creates a new variable userage that holds the value of obj.age (which is 24).
// However, the variable age is not defined in the current scope, so when you try to log age, it results in a ReferenceError.

//--------------------------------------------------

// x = 10;
// console.log(x); // 10
// var x; // This is hoisted, but the assignment happens after the console.log
// In this code, the variable x is declared with var, which is hoisted to the top of its scope.

//--------------------------------------------------

// let {length} = "sai"
// console.log(length) // 3
// In this code, you are using destructuring assignment to extract the length property from the string "sai".
// The length property of a string returns the number of characters in the string.
// So, length will be assigned the value 3, which is the number of characters in "sai".

//--------------------------------------------------

// let a = [1,2]
// let b = a
// b.push(3)
// console.log(a) // [1, 2, 3]
// In this code, you are creating an array a with the values [1, 2].
// Then, you assign b to reference the same array as a.
// When you call b.push(3), it modifies the array that both a and b reference.
// Since both variables point to the same array in memory, the change is reflected in both a and b.
// So, when you log a, it will show [1, 2, 3] because the array has been modified by the push operation on b.

//--------------------------------------------------

// let x = (10>9>8)
// console.log(x === true) // false
// In this code, the expression (10 > 9 > 8) is evaluated from left to right.
// First, 10 > 9 evaluates to true (which is 1 in JavaScript).
// Then, the expression becomes 1 > 8, which evaluates to false.
// So, x is assigned the value false, and when you check if x === true, it returns false because x is actually false.

//---------------------------------------------------

// const x = [];
// x[4] = 1;
// x.forEach((i) => {
//     console.log("Hi") 
// })

//it will print "hi" only one time.
// In this code, you are creating an empty array x and then assigning the value 1 to the index 4 of the array.
// The array x will have a length of 5, but only the index 4 will have a value (1), while indices 0, 1, 2, and 3 will be empty.
// When you call x.forEach, it iterates over the array and calls the provided function for each element.
// Since indices 0, 1, 2, and 3 are empty, the forEach loop will only execute the function for index 4, which has the value 1.
// Therefore, it will print "Hi" only once for the value at index 4.

//----------------------------------------------------

// let a = 5;
// let b = a++
// console.log(a+b)// 11
// In this code, the variable a is initially set to 5.
// The expression b = a++ uses the post-increment operator, which means that the value of a is assigned to b before a is incremented.
// So, b will be assigned the value 5, and then a will be incremented to 6.
// When you log a + b, it will be 6 + 5, which equals 11.

//-----------------------------------------------------

// const arr =[]
// arr.push(1)
// console.log(arr) // [1]
// // In this code, you are creating an empty array arr and then using the push method to add the value 1 to the array.
// // The push method modifies the original array by adding the specified element to the end of the array.

//------------------------------------------------------

// console.log([] == []) // false
// In JavaScript, when you compare two arrays using the == operator, it checks if they are the same object in memory.
// Since both arrays are different objects, even though they have the same contents, the comparison returns false.
// console.log({} == {}) // false
// Similarly, when you compare two empty objects using the == operator, it also checks if they are the same object in memory.

//-----------------------------------------------------

// const name = "pratik"
// age = 27

// console.log( delete name) // false
// console.log( delete age) // true
// In JavaScript, you cannot delete variables declared with var, let, or const using the delete operator.
// The delete operator is used to remove properties from objects, not variables.
// In this case, name is a constant variable, so delete name returns false.
// However, if age is declared without var, let, or const (as a global variable), delete age returns true because it can be deleted from the global object.

//-----------------------------------------------------

// const arrowFunc = () => {
//     console.log(this.count) // undefined
// }
// arrowFunc()
// In this code, arrowFunc is an arrow function.
// Arrow functions do not have their own this context; they inherit the this value from the surrounding lexical scope.
// Since there is no count property in the global scope, this.count is undefined.

//-----------------------------------------------------

// let str = "change"
// str = str.replace("c", "r")
// console.log(str) // "rhnage"
// In this code, you are using the replace method to replace the first occurrence of the character "c" with "r" in the string str.
// The replace method returns a new string with the specified replacement, so str is updated to "rhnage".

//----------------------------------------------------

// var arrA = [1,2]
// var arrB = arrA.slice()
// arrB[0] = 42;
// console.log(arrA) // [1, 2]
// console.log(arrB) // [42, 2]
// In this code, arrA is an array with the values [1, 2].
// The slice method creates a shallow copy of the array, so arrB is a new array with the same values as arrA.
// When you modify arrB by changing the first element to 42, it does not affect arrA because they are now two separate arrays.

//-----------------------------------------------------

// var arrA = [0]
// var arrB = arrA
// arrB[0] = 42;
// console.log(arrA) // [42]
// console.log(arrB) // [42]
// In this code, arrA is an array with the value [0].
// When you assign arrB to arrA, both variables point to the same array in memory.
// When you modify arrB by changing the first element to 42, it also affects arrA because they are referencing the same array.

//----------------------------------------------------

// var objA = {prop1 : 42}
// var objB = objA
// objB = {}
// console.log(objA) // { prop1: 42 }
// console.log(objB) // {}
// In this code, objA is an object with a property prop1 set to 42.
// When you assign objB to objA, both variables point to the same object in memory.
// However, when you reassign objB to a new empty object ({}), it no longer references the same object as objA.
// Therefore, objA remains unchanged, and objB is now a separate object with no properties.s

//------------------------------------------------------

// var objA = {prop1 : 42}
// var objB = objA
// objB.prop1 = 60
// console.log(objA) // { prop1: 60 }
// console.log(objB) // { prop1: 60 }
// In this code, objA is an object with a property prop1 set to 42.
// When you assign objB to objA, both variables point to the same object in memory.
// When you modify objB by changing the value of prop1 to 60, it also affects objA because they are referencing the same object.

//------------------------------------------------------

// var str1= "sai"
// var str2 = str1
// str2 = "pratik"
// console.log(str1) // "sai"
// console.log(str2) // "pratik"
// In this code, str1 is a string with the value "sai".
// When you assign str2 to str1, both variables point to the same string value.
// However, strings in JavaScript are immutable, meaning you cannot change the original string.
// When you reassign str2 to a new string "pratik", it creates a new string in memory, and str2 now points to that new string.
//str1 remains unchanged because it is primitive and pass by value, not by reference.

//----------------------------------------------------

// function sum(a=5, b= 10){
//     console.log(a+b);
// }
// sum(null,20) // 20
// In this code, the function sum has default parameters a and b.
// When you call sum(null, 20), the first argument null is passed to a, and the second argument 20 is passed to b.
// The default value for a is 5, but since you passed null, it overrides the default value.

//----------------------------------------------------

// let timer = setTimeout(() => {
//        console.log("Hello, World!");
// },0)

// clearTimeout(timer);
// In this code, setTimeout is used to schedule a function to be executed after a delay of 0 milliseconds.
// However, clearTimeout is called immediately after, which cancels the scheduled timeout.
// As a result, the function inside setTimeout will not be executed, and "Hello, World!" will not be printed to the console.
// This demonstrates how you can cancel a scheduled timeout using clearTimeout before it has a chance to execute.
//setTimeout will wait for the event loop to be free, but since we cleared it immediately, it will not execute.

//---------------------------------------------------

// let person = {name:"sai"}
// const members = [person]
// person = null;

// console.log(members) // [{name: "sai"}]
// In this code, you create an object person with a property name set to "sai".
// Then, you create an array members and add the person object to it.
// After that, you set person to null, but this does not affect the members array.
// The members array still contains a reference to the original person object, so when you log members, it will show [{name: "sai"}].

//---------------------------------------------------

// let str = "sai"
// str.length = 0;
// console.log(str.length) // 3
// In this code, you are trying to set the length property of the string str to 0.
// However, strings in JavaScript are immutable, meaning you cannot change their length or modify them directly.
// The length property of a string is read-only, so attempting to set it will not have any effect.

//---------------------------------------------------

// var person ={
//  name: "sam",
//  hello: function(){
//     console.log(this.name)
//  }
// }
// person.hello(); // "sam"
// In this code, you have an object person with a property name set to "sam" and a method hello that logs the value of this.name.
// When you call person.hello(), the this keyword inside the hello method refers to the person object, so it prints "sam" to the console.

//---------------------------------------------------

// console.log([1,2]+ ![]) // "1,2false"
// In this code, the expression [1, 2] + ![] is evaluated.
// The empty array ![] is converted to a boolean value, which is false.
// When you use the + operator with an array and a boolean, JavaScript performs type coercion.
// The array [1, 2] is converted to a string "1,2", and false is converted to the string "false".

//---------------------------------------------------

// y=10
// var x = 1+y
// console.log(x) // 11
// In this code, the variable y is assigned the value 10.
// Then, the variable x is assigned the value of 1 + y, which is 1 + 10 = 11.
//Though y is declared without var, let, or const, it is still accessible in the global scope.

//---------------------------------------------------

// function data (){
//     let a = b = 5
// }
// data()

// console.log(a)
//console.log(b) // 5
// ReferenceError: a is not defined
//because a is declared with let inside the function data, it is block-scoped and not accessible outside the function.
// and for b, it is implicitly declared as a global variable because it is not declared with var, let, or const.
// So, b is accessible in the global scope, and it has the value 5.

//--------------------------------------------------

// const arr1 = [1,2,3]
// const str1 = "1,2,3"

// console.log(arr1 == str1) // true
// In this code, arr1 is an array with the values [1, 2, 3], and str1 is a string with the value "1,2,3".
// When you use the == operator to compare an array and a string, JavaScript performs type coercion.
// The array arr1 is converted to a string by calling its toString() method, which results in "1,2,3".
// Since both values are now the same string, the comparison returns true.

//--------------------------------------------------

// x++
// console.log(x) //NaN
// var x = 13
// In this code, the variable x is incremented using the post-increment operator (x++), but it is done before x is declared.
// Since x is not yet defined at the time of the increment, it is treated as undefined.
// When you try to increment undefined, it results in NaN (Not a Number).

//--------------------------------------------------

// const x = {name: "sai"}
// const arr = ["name"]
// x[arr] = "pratik"
// console.log(x.name) //// "pratik"
// In this code, you are using an array arr with a single element "name" as a key to set a property on the object x.
// When you use an array as a key in an object, JavaScript converts the array to a string.
// In this case, arr is converted to the string "name", so you are effectively setting the property x["name"] to "pratik".
// Therefore, when you log x.name, it will output "pratik" because you have set the property "name" to that value.

//--------------------------------------------------

// for (var i = 0; i<10; i++){
//     setTimeout(function(){
//         console.log(i)
//     })
// }
// In this code, the for loop iterates from 0 to 9, and for each iteration, it schedules a setTimeout callback to log the value of i.
// However, since var has function scope, by the time the setTimeout callbacks are executed, the loop has already completed, and i has a value of 10.
// As a result, when the setTimeout callbacks are executed, they all log the value of i, which is 10.
// To fix this and log the values from 0 to 9, you can use let instead of var, which has block scope:

// for (let i = 0; i<10; i++){
//     setTimeout(function(){
//         console.log(i)
//     })
// }
// In this case, each iteration of the loop creates a new block scope for i, so the setTimeout callbacks will log the correct values from 0 to 9.
// This is a common issue in JavaScript known as the "closure inside a loop" problem, and using let instead of var is a common solution to it.
// This way, each setTimeout callback captures the value of i at the time it was created, resulting in the expected output of 0 to 9.

//--------------------------------------------------

// let x;

// if(x==1 && x==2 && x==3){
//     console.log("Hello")
// }

//we need to write a piece of code to make it print hello

// let x = {
//     value : 1,
//     toString : function () {
//         return this.value++;
//     }
// }

// if(x==1 && x==2 && x==3){
//         console.log("Hello")
// }
// In this code, we define an object x with a property value initialized to 1 and a toString method.
// The toString method increments the value property each time it is called and returns the current value.
// When the condition x==1 && x==2 && x==3 is evaluated, JavaScript implicitly calls the toString method on x to convert it to a primitive value for comparison.
// The first comparison x==1 calls toString, which returns 1 and increments value to 2 and so on.

//----------------------------------------------


// let str = "jscafe"
// str[0] = "c"
// console.log(str) // "jscafe"
// In this code, you are trying to change the first character of the string str from "j" to "c".
// However, strings in JavaScript are immutable, meaning you cannot change individual characters of a string directly.
// When you attempt to assign a new value to str[0], it does not modify the original string.
// Instead, str remains unchanged, and when you log it, it still outputs "jscafe".

// let str = "jscafe";
// str = "c" + str.slice(1);  // replace first letter with "c"
// console.log(str); // Output: "cscafe"

//-------------------------------------------

// let x = 1;
// let y = 2;

// console.log(x++ + ++y)// 4
// In this code, the expression x++ + ++y is evaluated.
// The post-increment operator (x++) returns the current value of x (which is 1) and then increments x by 1.
// The pre-increment operator (++y) increments y by 1 first (making it 3) and then returns the new value of y.
// So, the expression becomes 1 + 3, which equals 4.

//-------------------------------------------

// let arr = [1,2]
// let rev = arr.reverse();
// console.log(arr, rev)
// In this code, the reverse() method is called on the array arr.
// The reverse() method reverses the order of the elements in the array in place and returns a reference to the same array.
// So, both arr and rev will point to the same reversed array.
// When you log arr and rev, they will both output [2, 1] because the original array has been modified by the reverse() method.

//-------------------------------------------

// var x = 1;
// let y = 1;

// {
//     var x = 2;
//     let y = 2;
// }
// console.log(x,y) // 2 1
// In this code, the variable x is declared with var, which has function scope.
// The variable y is declared with let, which has block scope.
// Inside the block, you reassign x to 2, which modifies the global variable x.
// However, the variable y inside the block is a separate variable with block scope, so it does not affect the outer y.
// When you log x and y outside the block, x will be 2 (the modified value), and y will still be 1 (the outer variable).

//-------------------------------------------

// if(false){
//     var a = "sai"
// }
// console.log(a) // "undefined"
// In this code, the variable a is declared with var inside an if block that evaluates to false.
// However, since var has function scope (or global scope if not inside a function), the variable a is hoisted to the top of its scope.
// When you log a outside the if block, it is still accessible, but since it was never assigned a value, it is undefined.

//-------------------------------------------

// let a = [1]
// let b = [2]

// console.log(a+b) // 12

//-------------------------------------------

// let a = [];
// let b = false;
// console.log(a==b)

// a == b becomes [] == false (an array compared to a boolean).
// JavaScript converts [] to an empty string "", then to number 0.
// false is also converted to number 0.
// So it becomes 0 == 0, which is true.

//---------------------------------------------

// let x = "Learn"
// console.log(x.substring(5,1))// earn

// The string is: "Learn" → indexed as L(0), e(1), a(2), r(3), n(4)
// substring(5, 1) means get characters from index 5 to 1 — but JavaScript swaps them to substring(1, 5)
// It extracts characters from index 1 to 4 (end is not included).
// So the result is: "earn"

//---------------------------------------------

// (function(num){
//     console.log(num*num)
// })(false)

// false is passed to the function as num.
// In JavaScript, false becomes 0 in math operations.
// So num * num → 0 * 0 → 0 is printed.

//----------------------------------------------

// const data = {
//     id: "1"
// };
// data.id = "2"
// console.log(data.id)

//--------------------------------------------

// function data(){
//     let a = b = 5
// }
// data()

// console.log(b)
// console.log(a)

// b is assigned without let/var/const, so it becomes global — console.log(b) prints 5.
// a is declared with let inside the function — it’s not accessible outside.
// console.log(a) gives ReferenceError.

//---------------------------------------------

// let arr1 = [1,2, [3,4]]
// let arr2 = [...arr1]
// arr2[1] = 10;
// arr2[2][0] = 100
// console.log(arr1)

// arr2 = [...arr1] creates a shallow copy of arr1.
// Primitive values like arr1[1] are copied by value, so changing arr2[1] doesn’t affect arr1.
// Nested arrays like arr1[2] are copied by reference, so both arr1 and arr2 share the same inner array.
// Changing arr2[2][0] modifies the nested array, which affects arr1 as well.
// So, final arr1 is: [1, 2, [100, 4]].

//-------------------------------------------------

// new Promise(() => {
//     console.log("d")
// })
// console.log("s")

// You create a new Promise with a callback function that immediately logs "d".
// The Promise executor runs synchronously, so "d" is printed right away.
// After that, the console.log("s") runs and prints "s".
// So the output is: d, s

//--------------------------------------------------

// const box = {
//     x:5, y:10
// };
// Object.freeze(box);
// box.x = 100;
// console.log(box)

// Object.freeze(box) makes the object immutable — properties can’t be changed, added, or deleted.
// Trying to assign box.x = 100 fails silently (no error in non-strict mode), so x stays 5.
// The box object remains unchanged.
// Output will be: {x:5, y:10}

//--------------------------------------------------

// let person = {name : "sai"}
// const members = [person]
// person = null

// console.log(members)
// person is an object { name: "sai" } and members is an array holding a reference to that object.
// Setting person = null only changes the person variable — it does not affect the object inside the members array.
// So console.log(members) outputs: [{ name : "sai"}]

//--------------------------------------------------

// var arrA = [1,2,3]
// var arrB = arrA.slice();
// arrB[0] = 0
// console.log(arrA)

// arrA is [1, 2, 3].
// arrB = arrA.slice() creates a shallow copy of arrA.
// Changing arrB[0] = 0 only affects arrB, not arrA.
// So, console.log(arrA) outputs the original array: [1,2,3]

//---------------------------------------------------

// var x = 1;
// console.log(x)
// function x(){
//     console.log('2')
// }
// x()

// Function declarations are hoisted before variable declarations.
// So during hoisting, JavaScript does this internally:
// function x() { console.log('2'); }
// var x; // this declaration is hoisted, but not the value `1`
// Then at runtime, x = 1; overwrites the function x, so now x is a number.
// When x() is called, it tries to call a number like a function — and that gives a TypeError.
// output : 1
// TypeError: x is not a function

//------------------------------------------------------

// const a = {
//     count : 0
// }
// const b = a;
// b.count = a.count++
// console.log(b.count, a.count)

// a and b refer to the same object.
// a.count++ returns 0, then increments a.count to 1.
// But b.count = 0 overwrites that incremented value.
// Final result: a.count = 0, b.count = 0 — so it logs: 0,0

//--------------------------------------------------------

// const a = {}
// const b = {key: "b"}
// const c = {key : "c"}

// a[b] = 146
// a[c] = 286 

// console.log(a[b])

// In JavaScript, object keys in plain objects ({}) are always converted to strings.
// b and c are objects, so when used as keys, both become "[object Object]".
// So a[b] = 146 and a[c] = 286 are actually both setting the same key.
// The second assignment (a[c] = 286) overwrites the first.
// Hence, console.log(a[b]) prints 286. 

//-------------------------------------------------------

// var employeeId = "abc"

// function foo(){
//     employeeId = "123"
//     return;

//     function employeeId() {}
// }
// foo()
// console.log(employeeId) // abc

// Inside foo(), the function employeeId() is hoisted to the top of its local scope.
// So employeeId = "123" modifies the local function variable, not the global employeeId.
// The global employeeId ("abc") remains unchanged.
// Therefore, console.log(employeeId) outputs:

//---------------------------------------------------

// console.log(myVar)
// let myvar = 10 // reference error

//here the variables with let and const will go in temporal dead zone, means they will exist but can't be accessed

//---------------------------------------------------

// function job(){
//     return new Promise((
//         resolve,reject) => {
//             reject()
//         })
// }

// let promise = job()

// promise.then(() => {
//     console.log("1")
// }).then(() => {
//     console.log("2")
// }).catch(() => {
//     console.log("3")
// }).then(() => {
//     console.log("4")
// }) //3,4

// job() immediately rejects the promise.
// The first .then() is skipped due to rejection.
// The second .then() is also skipped for the same reason.
// .catch() is called → it handles the error → prints "3".
// The .then() after .catch() runs → prints "4".

//---------------------------------------------

// let a = 2
// let b = new Number(2)

// console.log(a==b) //true
// console.log(a===b) //false

// a is a primitive number (2), while b is a Number object (new Number(2)).
// == (loose equality) allows type coercion, so it converts both to the same type → returns true.
// === (strict equality) checks type and value → one is a number, the other an object → returns false.

//---------------------------------------------

// const numbers = [1,2,3,4,5]
// const [y] = numbers

// console.log(y) //1

// This is array destructuring.
// const [y] = numbers means: assign the first element of numbers to variable y.
// So y = 1.

//---------------------------------------------

// function func(){
//     try{
//         console.log("1")
//         return
//     }
//     catch(e){
//         console.log('2')
//     }
//     finally{
//         console.log("3")
//     }
//     console.log("4")
// }
// func() //1,3

// try block runs and prints "1".
// A return is encountered, but before returning, the finally block always executes.
// So "3" is printed from the finally block.
// The function then exits — code after finally (i.e., console.log("4")) is not executed.

//--------------------------------------------------------

// getData1()
// getData2()

// function getData1(){
//     console.log("Hello")
// }

// var getData2 = () => {
//     console.log("I am Sai")
// }

// Function Declarations (like getData1) are hoisted entirely, so you can call them before they're defined — works fine.
// Arrow Functions assigned to a var (like getData2) — only the variable is hoisted, not the function assignment.
// So at the time getData2() is called, it's still undefined.
// Hence, calling it causes a TypeError: getData2 is not a function

//------------------------------------------

// console.log(num) //undefined
// var num;
// num = 6;
// console.log(num) //6

//in first console we are printing it before giving value to num so it is undefined according to hoisiting
//i second we have already defined value of num so it print 6

//------------------------------------------

// numb = 6
// console.log(numb) //reference error : cannot access before initialization
// let numb;

//it will work in var but not in const and let as it goes in temporal dead zone

// numb = 6
// console.log(numb) //syntax error : missing initializer in const declaration
// const numb;

//-------------------------------------------

// console.log(typeof typeof 1)
//type of 1 = number, type of number = string, so output string

//---------------------------------------------

// const firstPromise = new Promise ((res,rej) => {
//     setTimeout(res, 500, "one")
// })

// const secondPromise = new Promise ((res,rej) => {
//     setTimeout(res, 200, "two")
// })

// Promise.race([firstPromise, secondPromise]).then(res => {
//     console.log(res)
// })

// firstPromise resolves after 500 ms with the value "one".
// secondPromise resolves after 200 ms with the value "two".
// Promise.race() returns a promise that settles as soon as one of the promises settles (either fulfilled or rejected).
// Since secondPromise resolves faster (200 ms), it wins the race.

//--------------------------------------------------




