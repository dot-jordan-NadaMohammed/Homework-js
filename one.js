console.log("Nada Alsahli")
console.log(typeof "Nada")
console.log(typeof 229)
const a=10;
let b=20;   
b=99;
console.log(a)
console.log(b)
console.log(100-(22*2+5)/2)
//



//
console.log (2<5&& 5>1)
console.log (2<9&& 5>9)

console.log (2<5 || 5>1)
console.log (9<=5 || 5>1)

console.log("Nada"=="sara")
console.log("Nada"==="nada")


//

function myFunction(){         // without parameter
    console.log("HelloWorld")
}
myFunction();


function firstName(fname){     //with parameter
    console.log("First Name: " + fname);
}
firstName("Nada");



//


const mName= function(mname){ // expression function
    return " Middle Name is :" + mname;
}
console.log(mName("Mohammed"));

const lName= function(lname){ // expression function
return " Last Name is :" + lname;
}
console.log(lName("Alsahli"));


//
function square(num) {      //declaration function
  return num * num;
}

console.log(square(4));

function result(a,b){           
    return a+b;
}
console.log(" The result is :"+ result(6,9));

//

let age=8;
if(age>=18){
    console.log("You can enter")
} else{
    console.log("You cannot enter")
}
//
let fruits = ["Apple", "Banana", "Orange"];
console.log(fruits);
console.log(fruits[2]);
fruits.push("Mango");
console.log(fruits);
fruits.pop();
console.log(fruits);



//


let person = {
name: " Nada",
age :23
}
console.log(person);

person.age=24;
console.log(person);
person.city="Amman";
console.log(person);

// for loop
let i;
for(i=0;i<=5;i++){
    console.log(i);
}
// while loop
let x=4;
while(x<8){
    console.log(x);
    x++;
}

// array with for loop
let colors = ["Red", "Green", "Blue"];
for(i=0 ;i<=colors.length-1;i++){
    console.log(colors[i]);
}

//
let person1 = {
  name: "Nada",
  age: 23,
  city: "Amman"
};

for (let key in person) {
  console.log(key, person1[key]);
}



