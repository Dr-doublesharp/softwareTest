// import {person} from './'
//constructor//

let Apple = new Product("1001","Food","Apple",5,15);
let Banana = new Product("1002","Food","Banana",2,15);

let Pc = new Product("2001","Electronics","HP",500,20);
let Ps5 = new Product("2002","Electronics","PlayStation 5",300,20);

let Customer1 = new Customer([Apple,Pc]);

Customer1.SetReceipt(2,Ps5);

console.log(Customer1.GetReceipt());
console.log(Customer1.TotalPrice());