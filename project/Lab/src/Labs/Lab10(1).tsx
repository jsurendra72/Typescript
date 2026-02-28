interface User {
  readonly id: number; 
  name: string;
  age?: number;         
}
let user1: User = {
  id: 1,
  name: "surendra",
  age: 22
};
console.log(user1.id);
console.log(user1.name);
console.log(user1.age);