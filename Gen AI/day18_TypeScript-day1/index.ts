// 1. inference 
// 2. annotation
// 3. any
// 4. aliases 


// type Product = {
//     name: string,
//     description: string,
//     price: number
// }

// function getDiscountedPrice(product: Product, discount: number) {
//     return product.price - (product.price * discount)
// }

// const product = {
//     name: "laptop",
//     description: "This is a honor laptop",
//     price: 52000
// }
// console.log(getDiscountedPrice(product, 0.2));

/*
 * ### inference: at the basic of value automatically define the type of variable
 */

let a = 10;
// a = "hello"; // it's shows the error because of variable value is number type inferencelly
let greeting = "welcome";
// greeting = 10

/*
 * ### annotation: we define type of variable manually
 */
let id = "one";
// id = 34;    // we already declared b variable as a string so can't update value as a number

/*
 * any: is a worst case in type script
 */

let age; // don't do that

let price = 0; // do this
let cost: number; // otherwise do this

const products: any = {
  name: "Banana",
  //   description: "highly reach potassium",
  price: 40,
};

products.name.toLowerCase();
products.description.toLowerCase();
products.price.toLowerCase(); // we can't use string method for number but when we any we can use

/*
 * Array:
 */

let item = ["apple", "banana", "grave"]; // inference
let items: string[] = ["apple", "banana", "grave"]; // annotation: array of string

let machine = ["tractor", 35, "power weeder"]; // inference array: store different type of value

let device: Array<string | number> = ["mobile", 43, "tablet", 55]; // annotation: different type of value in array
device.push(563);
device[4]; // we can access the value

let unique: string[] | number[]; // either we can store number or string
unique = ["man", "animal", "plant"]; // string
unique = [2, 3, 4, 4]; // number

/*
 * ### Empty array
 */

let str = []; // array of any don't prefer
let array: string[]; // array of string
let arrs: number[]; // array of number

let arr: string[][] = [
  ["me", "one"],
  ["hello", "me"],
]; // array of array of string

/*
 * ### Tuple: we must store 2-3 value in the tuple this is limitation for developer
 *            not more otherwise prefer object.
 */

let value: [string, number] = ["hello", 23];
value.push(34);
// value[2];   // we can't access 2 index value from tuple

let read: readonly string[] = ["hello", "by", "go"];
// read.push("start"); // it's show error only read variable is only for reading data

/*
 * ### Object types:
 */

const user = {
  // inference
  name: "Vaibhav",
  course: "BCA",
  age: 24,
};
// user.age = "twenty four"; // age is number type so we can't store string

let profile: {
  // annotation: type declared
  name?: string;
  readonly email: string;
  age?: number; // ? = optional
};

profile = {
  name: "vaibhav",
  email: "vaibhav@gmail.com",
  age: 23, // property is optional so when we will use need check is exist or not
};

profile.name = "vinayak";
// profile.email = "vaibhav";   // can't assign because readonly

if (profile.age)
  // here we are checking age property exist or not
  console.log(profile.age + 23);

if (profile.name) console.log(profile.name.toUpperCase());

/*
 * ### Aliases Types:
 */
// aliases must be pascal case

type Product = {
  readonly _id: number;
  description: string;
  price?: number;
};

let product: Product;

product = {
  _id: 1,
  description: "This is a product",
  // price: 100, // optional no need to declare price property
};


