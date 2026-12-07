// day3:

/*
 * interface:
 */

// userSchema: {_id, name, email, hashedPassword}
// req.body: {name, email, password},
// res.body: {name, email}

interface User {
  readonly _id: string;
  name: string;
  email: string;
  hashedPassword: string;
}

interface ReqBody {
  name: string;
  email: string;
  password: string;
}

interface ResBody {
  readonly _id: string;
  name: string;
  email: string;
}

interface User {
  age: number;
}

// ### interface extends
interface Admin extends User {
  role: string;
  permission: string;
  // name: number; // error: because number is not assignable to type string2
}

let user: Admin;

// ### extend property using type aliases and &: but it's not usable use interface always
type Users = {
  readonly _id: string;
  name: string;
  email: string;
  hashedPassword: string;
};

type Administer = Users & {
  role: string;
  permission: string;
  // name: number;
};

let users: Administer;
// users.name = "vaibhav"; // it's show error when wer performing the operation vaibhav is not assignable to type number

/*
 *  ### unknown
 */
let data: unknown = JSON.parse('{ "status": "Ok" }');
if (typeof data === "object" && data !== null && "status" in data)
  // narrowing: check the coming data
  data.status;

/*
 *  ### as
 */
let res = JSON.parse('{"success": "true"') as { success: string };
res.success; // if we know which data is coming so as is good>
let response = JSON.parse('{"success": "true"') as { status: string };
// response.success; // here success is don't exist of type {status: string}

function fetchData() {
  return JSON.parse('{"status": "ok"}') as { status: string }; // return string using as type declaration
}
let fetchedData = fetchData();

/*
 *  ### satisfies
 */

interface UserData {
  readonly _id: string;
  name: string;
  email: string;
  role: "Admin" | "Manager" | "Employee";
}

const userData = {
  _id: "adafd",
  name: "Vaibhav",
  email: "vaibhav@gmail.com",
  role: "Admin",
} satisfies UserData; // when i used satisfies then userData show role: "Admin" only

const manager = {
  _id: "afdad",
  name: "Vinayak",
  email: "vinayak@gmail.com",
  role: "Manager",
} satisfies UserData;

/*
 *  ### keyof
 */

interface User {
  readonly _id: string;
  name: string;
  role: "Admin" | "Manager" | "Employee";
}

type keys = keyof User; //  union of literal
let key: keys;
key = "_id"; // "_id" | "name" | "email" | "hashedPassword"

/*
 *  ### typeof
 */

let userProfile = {
  id: "sadfa34",
  name: "Vaibhav",
  email: "vaibhav@gmail.com",
  age: 25,
};

type userProfile = typeof userProfile; // it's show the type of object

/*
 *  ### as const: freeze the properties or can't update delete only read allow
 */

const meta = {
  id: "34adf",
  name: "Vinayak",
  email: "vinayak@gmail.com",
  password: "vinayak#123",
} as const;

// meta.name = "hello"; // can't assign 'name' because it's read-only-property

const array = [
  {
    id: "345",
    name: "Vir",
    email: "vir@gmail.com",
    password: "Vir345",
  },
  {
    id: "234",
    name: "Ganesha",
    email: "ganesha@gmail.com",
    password: "ganesha#123",
  },
] as const;

// array[0].id = "213"; // can't assign 'id' because it's read-only-property
// delete array[1].name; // can't perform delete operation because read-only allow using as const

let arr = ["me", "you", "they", "it"] as const;
// arr[2] = "he"  // can't assign '2 index' because it's read-only-property
// delete arr[0];  // can't delete operation when as const used
// arr.push("she"); can't perform operations because const declared
// arr.pop();

let age = 25 as const;
// age = 24; // type '24' not assignable to type '25'

/*
 *  ### enum: store set of constant value
 */

enum Role {
  Admin = "Admin",
  Manager = "Manager",
  Employee = "Employee",
}

let userRole = {
  _id: "herlfdf",
  name: "Vaibhav",
  age: 34,
  role: Role.Manager,
};

/*
 *  ### Generics:
 */
// <T>: Dynamic type declaration
function getFirstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

let ele = getFirstElement(["hello", 2, 3, 5]); // it's show the type: number | string | undefined

if (typeof ele === "string")
  // need to check string element
  ele?.toUpperCase();

interface UserProfile {
  readonly _id: string;
  name: string;
  role: "Admin" | "Manager" | "Employee";
}

function getUserData(id: string): Promise<UserProfile> {
  return Promise.resolve({
    _id: id,
    name: "Vaibhav",
    role: "Admin",
  });
}

// Awaited: handle the promise
// ReturnType: show only return data not complete function
type UserType = Awaited<ReturnType<typeof getUserData>> // it's return the type of function

