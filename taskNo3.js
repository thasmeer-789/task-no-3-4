// You have an array of products with their prices:
// 
// - Create a new array of product names.
// - Create a new array of discounted prices (20% off for each product).
// - Filter the products to get only those with a discounted price > 20.
// - Calculate the total discounted price of all products.

let products = [
  { name: "Shoes", price: 50 },
  { name: "Hat", price: 15 },
  { name: "Jacket", price: 120 },
  { name: "Socks", price: 5 }
];

let names = products.map(value => value.name);
console.log(names)

let discount = products.map(value => value.price*80/100);
console.log(discount);

let filter = discount.filter((a) => a > 20);
console.log(filter);

let reduce = discount.reduce((a,b)=>a+b);
console.log(reduce);

