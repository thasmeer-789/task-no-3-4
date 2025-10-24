// You have an array of orders from an online store:

// jsx
// *Tasks:*

// 1. Create a *new array* containing only the *totals of completed orders*.
// 2. Calculate the *sum of all completed order totals*.
// 3. Create a *new array of customer names* who have *completed orders with totals greater than 200*.
// 4. Combine steps 1–3 into *a single chain of methods*, if possible, without using any intermediate variables.
// 5. Write a *function* that, given an order object, returns a string like:
    
//     "Customer <name> has an order of $<total> and its status is <status>".
    
//     Use this function to *print all orders* to the console.
//     


const orders = [
  { id: 1, customer: "Alice", total: 250, status: "completed" },
  { id: 2, customer: "Bob", total: 80, status: "pending" },
  { id: 3, customer: "Charlie", total: 120, status: "completed" },
  { id: 4, customer: "Dave", total: 300, status: "completed" },
  { id: 5, customer: "Eve", total: 50, status: "pending" }
];

//1
let completed =[];
for(let x of orders){
  if(x.status=="completed"){
    completed.push(x)
  }
}    console.log(completed);

//2 
let summer=[];
for(let i of completed){
  summer.push(i.total)
}
  console.log(summer);

let sum = summer.reduce((a,b)=>a+b);
console.log(sum);

// name


let nam =[];
for(let a of completed){
  nam.push(a.total);
}
let namesOF=[];
let nameOf = completed.filter(value => value.total >200);
for(let b  of nameOf){
  namesOF.push(b.customer);
}
console.log(namesOF);



let completedOrders =orders.filter(o => o.status==="completed");
let totalOfCompleted = completedOrders.map(orders => orders.total);
let sumOfCompleted  = totalOfCompleted.reduce((a,b)=>a+b);
let nameOfCompleted = completedOrders.filter(value=>value.total>200).map(value => value.customer);
console.log(completedOrders);
console.log(totalOfCompleted);
console.log(sumOfCompleted);
console.log(nameOfCompleted);


//5
function string(value){
  return ` Customer ${value.customer} has an order of ${value.total} and its status is ${value.status}`
}
orders.forEach(order => {
  console.log(string(order));
  
  
});