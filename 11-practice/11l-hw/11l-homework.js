const minmax = []
let minimum = Infinity
let maximum = -Infinity

if (minmax.length === 0){
  console.log(null)
}

for (let i = 0; i < minmax.length; i++){
  if (minmax[i] < minimum){
    minimum = minmax[i];
  }
  if (minmax[i] > maximum){
    maximum = minmax[i];
  }
}
console.log(minimum);
console.log(maximum);

