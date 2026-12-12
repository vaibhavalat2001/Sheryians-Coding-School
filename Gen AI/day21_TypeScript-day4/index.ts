// day4: utility types

/*
 *  user: {id, name, email, hashpassword}
 */

/*
 *  request: {name, email, password}
 */

/*
 *  response:{id, name, email}
 */

interface User {
  readonly id: string;
  name: string;
  email: string;
  hashPassword: string;
  dob?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface RequestBody {
  name: string;
  email: string;
  password: string;
}

interface ResponseBody {
  readonly id: string;
  name: string;
  email: string;
}

type ReqBody = Pick<User, "name" | "email">; // pick user object property
type ResBody = Omit<User, "hashPassword" | "createdAt" | "updatedAt">; // remove object property
type UpdateUser = Partial<User>; // set optional all property
type ReadOnlyUser = Readonly<User>; // set readonly all property
type RequiredUser = Required<User>;

let require: RequiredUser = {
  // i set dob is option but here using required utility so required optional property also.
  id: "hello",
  name: "vaibhav",
  email: "vaibhav@gmail.com",
  hashPassword: "aeraef34r4",
  createdAt: new Date(),
  updatedAt: new Date(),
  dob: "04/12/2001",
};
