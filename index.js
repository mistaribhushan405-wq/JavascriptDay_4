console.log("I am a tutorial on loops");

console.log(1);

//FOR LOOP
let a = 1;
for (i = 0; i < 100; i++) {
  console.log(a + i);
}

let obj = {
  name: "yash",
  role: "web devl",
  company: "NA",
};

//FORIN LOOP
for (const key in obj) {
  console.log(key);
}

// FOROF LOOP
for (const C of "bhushan") {
  console.log(C);
}

// WHILE LOOP

let b = 6;
while (b < 10) {
  console.log(b);
  b++;
}

// DO WHILE LOOP
let o = 10;
do {
  console.log(o);
  o++;
} while (o < 15);
