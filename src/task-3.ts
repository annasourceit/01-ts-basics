const usernames:String[] = ["alice", "bob", "charlie"];

const ratings:Number[] = [4.5, 3.8, 5];

type Product = {
    id: number;
    title: string;
}
const products:Product[] = [
  { id: 1, title: "Phone" },
  { id: 2, title: "Laptop" },
];

console.log("Usernames:", usernames);
console.log("Ratings:", ratings);
console.log("Products:", products);