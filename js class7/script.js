// Array destructuring 
// Object destructuring
// freeze method 
// seal method 
// Nested object // location naem ka key word yaha par problem create kyo kar raha tha ye sir se puchhna 
// for of loop // it used for array and strings it gives  more control like can use break and continue 
// for in loop 


                // Array destructuring //
    
 //Array ki values ko indivizuals variables me store karne ki process ko hi array dstructuring kaha jata he 




// let arr=[2,3,45,6,66,77,88,889,87,77,65,56665];
// console.log(arr)
// for(value of arr){
//     console.log(value)
//     if(value==88)
//         break;
// }

// for(value of arr){
//     console.log(value)
//     if(value==77){
//         continue;
//     }
// }

// Array Destructuring – Short Names + Examples
// const arr = [10, 20, 30, 40, 50];


// Basic

// const [a, b] = arr;
// console.log(a, b); // 10, 20


// Skip

// const [a, , b] = arr;
// console.log(a, b); // 10, 30


// Default

// const [a = 100, b] = [undefined, 20];
// console.log(a, b); // 100, 20


// Rest

// const [a, b, ...rest] = arr;
// console.log(a, b, rest); // 10, 20, [30, 40, 50]


// Nested

// const [a, b, [c, d]] = [1, 2, [3, 4]];
// console.log(a, b, c, d); // 1, 2, 3, 4

// Object Destructuring – Short Names + Examples
// const obj = { x: 1, y: 2, z: 3 };


// Basic

// const { x, y } = obj;
// console.log(x, y); // 1, 2


// Rename (Alias)

// const { x: a, y: b } = obj;
// console.log(a, b); // 1, 2


// Default

// const { x = 10, y = 20, w = 100 } = obj;
// console.log(x, y, w); // 1, 2, 100


// Rest

// const { x, ...rest } = obj;
// console.log(x, rest); // 1, { y: 2, z: 3 }


// Computed Key

// const key = "y";
// const { [key]: value } = obj;
// console.log(value); // 2


// Nested

// const user = { name: "Vijay", address: { city: "Bhopal", pin: 462001 } };
// const { name, address: { city } } = user;
// console.log(name, city); // Vijay, Bhopal

// 📌 Extra: Function Parameter Destructuring

// 👉 Interview me ye use case puchha jata hai.

// function printUser({ name, age }) {
//   console.log(name, age);
// }
// printUser({ name: "Vijay", age: 22 });
// // Vijay 22

// 📌 1. Object.freeze()

// 👉 Definition:
// Object.freeze(obj) ek object ko completely freeze kar deta hai.

// ❌ New properties add nahi kar sakte.

// ❌ Existing properties delete nahi kar sakte.

// ❌ Existing properties ke values modify nahi kar sakte.

// ✅ Bas read hi kar sakte ho.

// 👉 Matlab object immutable ban jata hai (read-only).

// Example:
// const person = {
//   name: "Vijay",
//   age: 23
// };

// Object.freeze(person);

// person.age = 25;       // ❌ Change nahi hoga
// person.city = "Bhopal"; // ❌ Add nahi hoga
// delete person.name;     // ❌ Delete nahi hoga

// console.log(person); // { name: "Vijay", age: 23 }


// ✔️ Output wahi raha, object freeze ho gaya.

// 📌 2. Object.seal()

// 👉 Definition:
// Object.seal(obj) ek object ko seal karta hai.

// ❌ New properties add nahi kar sakte.

// ❌ Existing properties delete nahi kar sakte.

// ✅ Lekin existing properties ke values ko modify kar sakte ho.

// 👉 Matlab object ki structure fix ho jati hai, lekin andar ke values ko update kar sakte ho.

// Example:
// const car = {
//   brand: "Toyota",
//   year: 2020
// };

// Object.seal(car);

// car.year = 2022;       // ✅ Update hoga
// car.model = "Innova";  // ❌ Add nahi hoga
// delete car.brand;      // ❌ Delete nahi hoga

// console.log(car); // { brand: "Toyota", year: 2022 }


// ✔️ Values update ho gayi, lekin new property add nahi hui aur delete bhi nahi hui.

// Object.seal()

// 👉 Definition:
// Object.seal(obj) ek object ko seal karta hai.

// ❌ New properties add nahi kar sakte.

// ❌ Existing properties delete nahi kar sakte.

// ✅ Lekin existing properties ke values ko modify kar sakte ho.

// 👉 Matlab object ki structure fix ho jati hai, lekin andar ke values ko update kar sakte ho.

// Example:
// const car = {
//   brand: "Toyota",
//   year: 2020
// };

// Object.seal(car);

// car.year = 2022;       // ✅ Update hoga
// car.model = "Innova";  // ❌ Add nahi hoga
// delete car.brand;      // ❌ Delete nahi hoga

// console.log(car); // { brand: "Toyota", year: 2022 }


// ✔️ Values update ho gayi, lekin new property add nahi hui aur delete bhi nahi hui.
// Nested object destructuring ka matlab hai ek object ke andar dusra object (nested structure) ko directly tod-kar (extract karke) values ko alag variables me lena.
// Isme dot notation use nahi karna padta, sirf destructuring se hi andar tak access mil jata hai.

// 📌 Basic Example
// const user = {
//   name: "Vijay",
//   address: {
//     city: "Bhopal",
//     pin: 462001
//   }
// };

// // Normal way (without destructuring)
// console.log(user.address.city);  // Bhopal

// // Nested destructuring
// const { address: { city, pin } } = user;
// console.log(city, pin); // Bhopal 462001


// ✔️ Yahan pe address object ke andar se city aur pin ko directly extract kiya.

// 📌 With Renaming (Alias)
// const user = {
//   name: "Vijay",
//   address: {
//     city: "Indore",
//     pin: 452001
//   }
// };

// const { address: { city: c, pin: p } } = user;
// console.log(c, p); // Indore 452001


// ✔️ Yahan city ko c aur pin ko p naam se rename kar diya.

// 📌 With Default Values
// const user = {
//   name: "Vijay",
//   address: {
//     city: "Delhi"
//   }
// };

// const { address: { city, pin = "Not Available" } } = user;
// console.log(city, pin); // Delhi  Not Available


// ✔️ Agar koi property missing ho to default value le lega.

// 📌 With Multiple Nested Levels
// const company = {
//   emp: {
//     name: "Amit",
//     job: {
//       title: "Developer",
//       skills: ["JavaScript", "React"]
//     }
//   }
// };

// const { emp: { job: { title, skills: [firstSkill, secondSkill] } } } = company;

// console.log(title);        // Developer
// console.log(firstSkill);   // JavaScript
// console.log(secondSkill);  // React


// ✔️ Yahan pe 2 level nesting (emp → job → skills array) ko tod diya.

// 📌 Function Parameter me Nested Destructuring
// function printUser({ name, address: { city } }) {
//   console.log(`${name} lives in ${city}`);
// }

// printUser({ name: "Ravi", address: { city: "Bhopal" } });
// // Ravi lives in Bhopal


// ✔️ Direct function ke parameter me nested destructuring kar li.