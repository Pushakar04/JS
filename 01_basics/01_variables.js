const accountId = 11453
let accountEmail = "pushkarsrivastava696@gmail.com"
var accPassword = "12345"
accountCity = "jaipur"

// accountId = 2 --> not allowed

accountEmail = "10322@mitepu.edu.in"
accPassword = "121345"
accountCity = "Pune"

let accountState;

console.log(accountId);

/*
prefer not to use var , because of issue in block scope and functional scope
*/

console.table([accountId, accountEmail, accPassword, accountCity, accountState]);
