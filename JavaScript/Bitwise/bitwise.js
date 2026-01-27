// Bitwise Operators in JavaScript

// Bitwise AND (&)
let a = 5 & 6; 
     // 5: 101, 
   // Result: 100 (4 in decimal)

console.log(a); // Output: 4

// Bitwise OR (|)
let b = 7 | 3; 
     // 7: 111, 
     // 3: 011
// Result: 111 (7 in decimal)
console.log(b); // Output: 7

// Bitwise XOR (^)
let c = 11 ^ 3; // 11: 1011, 3: 0011
// Result: 1000 (8 in decimal)
console.log(c); // Output: 8

// Bitwise NOT (~)
let d = ~4; // 4: 0100
// Result: 1011 (-5 in decimal)
console.log(d); // Output: -5

// Left Shift (<<)
let e = 9 << 2; 
// 9: 1001, 2: 10
// 
// Result: 100100 (36 in decimal)
console.log(e); // Output: 36   

// Right Shift (>>)
let f = 22 >> 2; // 22: 10110
// Result: 101 (5 in decimal)
console.log(f); // Output: 5    

// Unsigned Right Shift (>>>)
let g = 15 >>> 2; // 15: 1111
// Result: 11 (3 in decimal)
console.log(g); // Output: 3


// Unsigned Right Shift with Negative Number (>>>)
let h = -11 >>> 2; // -11: 11111...100100
// Result: 1111...1100 (large positive number in decimal)
console.log(h); // Output: 1073741821


//Bitwise Operations

a = 5 & 6;
// 5=101, 6=110
// output: 5:101 & 6:110 :- 100: 4
console.log(a);

b = 7 | 3;
// 7=111, 3=11
// output: 111 | 011 :- 111 = 7
console.log(b);

c = 11 ^ 3;
// 11=1011, 3=11
// output: 1011 ^ 0011 := 1000: 8
console.log(c);

d = ~4;
// 4=100
//   00000000000000000000000000000100
//   11111111111111111111111111111011
//   -12147483648+2147483643

// output: ~100 :- 011 = 101:= -5
console.log(d);

t = ~-4;
// -4=...11111111111111111111111111111100
// output: ~...11111111111111111111111111111100 :- ...0000000000000000000000000000011 = 3
console.log(t);

e = 9 << 2;
// 9=1001, 2=10
// output: 1001 << 2 :- 100100 = 36
console.log(e);

f = 22 >> 2;
// 22=10110, 2=10
// output: 10110 >> 2 :- 101 = 5
console.log(f);

g = 15 >>> 2;
// 15=1111, 2=10
// output: 1111 >>> 2 :- 11 = 3
console.log(g);

h = -11 >>> 2;
// -11=11111...100100
// output: 11111...100100 >>> 2 :- 001111...111100 = 1073741821
console.log(h);

i = -6>>>1;
// -6=11111...1010
// output: 11111...1010 <<< 1 :- 11111...0100 = -12
console.log(i);