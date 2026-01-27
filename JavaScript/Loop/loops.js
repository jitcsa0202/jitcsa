// conditional statements
let day = 2;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    default:
        console.log("Invalid day");
} //Output: Tuesday

// loops
let a = 2;
let b = 3;
console.log(a>b ? "a is greater than b" : a<b ? "b is greater than a" : "a and b are equal" );

let c=5;
let d=3;
console.log(c>=d ? "c is greater than d" : c<d ? "d is greater than c" : "c is equal to d" );

//Loops for
for (let i = 3; i <= 10; i++) {
    console.log(i);
}


// while loop
let count = 2;
while(count <= 5) {
    console.log("count: ", count);
    count++;
}


// do while loop
let j = 0;
do {
    console.log("j: ", j);
    j++;
}
while(j<5);

//Break statement
for(let d=1; d<=10; d++)
{
    if (d===5) {
        break;
    }
    console.log("d: ", d);
}

//Continue statement
for(let e=1; e<=10; e++)
{
    if (e===5) {
        continue;
    }
    console.log("e: ", e);
}


// Functions
function jk(name){
    if(name){
        console.log("Hello, $(name)");
    } else{
        console.log("Hello, Stranger");
    }
    }
    jk("Jitendra"); // Output: Hello, Jitendra
    jk(); // Output: Hello, Stranger


