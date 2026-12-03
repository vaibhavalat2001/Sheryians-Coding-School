// ### day 2 function, rest parameter, default parameter,
//  optional chaining, optional parameter, null & undefine,
//  nullish culision, union, union & literal

/*
 *  functions
 */

type Sum = (a: number, b: number) => number;

// normal function
function add(a: number, b: number): number {
  return a + b;
}
// console.log(add(4, 3)); // 7

// fat arrow function
const sum: Sum = (a, b) => {
  return a + b;
};
// console.log(sum(3, 2)); // 5

type User = {
  _id: string;
  name: string;
  email: string;
};

let user = {
  _id: "45",
  name: "Vaibhav",
  email: "vaibhav@gmail.com",
};

// void for no return
function profile(user: User): void {
  console.log(user);
}
// profile(user);

// string for return type
// function profile(user: User): string {
//   return `Hello ${user.name}`;
// }
// console.log(profile(user));

// never for through error
// function profile(user: User): never {
//   throw new Error(`Hello ${user.name}`);
// }
// profile(user);

// **note: Not good to define type inside parameter
// function profile(user: { _id: string; name: string; email: string }): string {
//   return `Hello my name is ${user.name}`;
// }
// console.log(profile(user));

/*
 *  functional optional parameters
 */

// default parameter
function user1(name: string, age = 18): string {
  return `${name} is ${age} year old.`;
}
// console.log(user1("Vaibhav", 25));

// optional parameter: optional parameter not a first parameter
function user2(name: string, age?: number): void {
  console.log(`Hello, ${name}! `);
  if (age !== undefined) {
    if (age > 18) {
      console.log(`You are adult.`);
    } else {
      console.log(`You are not adult.`);
    }
  }
}
// user2("vaibhav", 25);

/*
 * function rest parameters
 */

function sumAll(...numbers: number[]) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}
// console.log(sumAll(1, 2, 3, 4, 5, 6));

function addNum(...numbers: (number | string)[]) {
  // return numbers.reduce((acc, curr) => acc + curr, 0);
  return numbers;
}
// console.log(addNum(2, 3, 4, 5, "4"));

/*
 * Union type
 */

type Passcode = string | number; //  assign value string or number, but can't perform property operation without condition

function logPasscode(passcode: Passcode) {
  if (typeof passcode == "string") {
    console.log(passcode.toUpperCase());
  } else {
    console.log(passcode);
  }
}
// logPasscode("Hello, Vaibhav");

let passcode: Passcode;
// console.log(passcode.toUpperCase()); // property don't exist for type number

/*
 * Union of literal types
 */

type httpMethod = "GET" | "POST" | "PUT" | "DELETE" | 25;

let method: httpMethod;

method = "GET";
method = "POST";
// method = "OPTION" // OPTION is not assignable on type httpMethod
method = 25;

/*
 * ### union of object shape
 */
type Profile = {
  _id: string;
  name: string;
  email: string;
  age: number;
};

type FetchUser =
  | { status: 200; user: Profile }
  | { status: 401; message: string };

let userData = {
  _id: "1",
  name: "Vaibhav",
  email: "vaibhav@gmail.com",
  age: 25,
};

function userProfile(data: Profile): FetchUser {
  return {
    status: 401,
    message: "hello",
  };
}
// console.log(userProfile(userData));

/*
 * Narrowing
 */

type Admin = {
  name: string;
  deleteAll: () => void;
};

type TeamLead = {
  name: string;
  manageTeam: () => void;
};

type RegularUser = {
  name: string;
};

function performAction(user: Admin | TeamLead | RegularUser): void {
  if ("deleteAll" in user) {
    user.deleteAll();
  } else if ("manageTeam" in user) {
    user.manageTeam();
  } else {
    console.log(`Hello ${user.name}`);
  }
}
// performAction("");

/*
 * Class
 */

class Administer {
  name: string;
  deleteAll(): void {
    console.log(`${this.name} deleted all.`);
  }

  constructor(name: string) {
    this.name = name;
  }
}

class Manager {
  name: string;
  manageTeam(): void {
    console.log(`${this.name} is manage the team.`);
  }

  constructor(name: string) {
    this.name = name;
  }
}

class Employee {
  name: string;

  constructor(name: string) {
    this.name = name;
  }
}

function greetUser(user: Administer | Manager | Employee): void {
  if (user instanceof Administer) {
    console.log("Hello, Admin!");
  } else if (user instanceof Manager) {
    console.log("Hello, Manager");
  } else if (user instanceof Employee) {
    console.log("Hello, Employee");
  }
}

const obj = new Employee("Vaibhav");

// greetUser(obj);

/*
 * optional Chaining
 */

type UserData = {
  readonly _id: string;
  name: string;
  email: string;
  age: number;
  address?: {
    state: string;
  };
};

function greet(user?: UserData) {
  console.log(user?.address?.state); // optional chaining
}
// greet();

/*
 * nullish coulision
 */
function welcome(user?: UserData) {
  console.log(user?.name ?? "hello");
}
welcome({
  _id: "23",
  name: "Vaibhav",
  email: "vaibhav@gmail.com",
  age: 45,
});



