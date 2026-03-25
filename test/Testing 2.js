let empname="Aravind";
let reversedEmp="";
for (let i= empname.length-1;i>=0;i--){
    reversedEmp=reversedEmp+empname.charAt(i);
}

console.log ("original string:"+empname);
console.log("reversed string: "+reversedEmp);

let Companyname ="java script programming language";
let reversedCompany = "";
for(let i=Companyname.length-1;i>=0;i--){
  reversedCompany=reversedCompany+Companyname.charAt(i);
}
console.log("original string:"+Companyname);
console.log("reversed:"+reversedCompany);

function findvowels (Rajendran){
 const vowels = [ 'a', 'e', 'i', 'o', 'u'];
// convert name to lower case and split into characters
const chars = name.toLowerCase().split('');
//filter out vowels
const foundvowels = chars.filter(char => vowels.includes(char));

return foundvowels
}
let name =("Rajendran");
console.log("vowels in the name:",findvowels(name));

// To print a pattern

function printPattern(rows){

for(let i = rows; i>=1; i--){
  let stars = "";
  for(let j=1; j<=1; j++){
    stars +="*";
  }
  console.log(stars);
}
}
printPattern(5);


function printPattern(rows) {
  for (let i = rows; i >= 1; i--) {
    let stars = "";
    for (let j = 1; j <= i; j++) {
      stars += "*";
    }
    console.log(stars);
  }
}

// Example usage:
printPattern(5);