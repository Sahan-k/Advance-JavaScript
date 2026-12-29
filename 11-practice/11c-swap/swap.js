swap = [1,20,30,5,6];
swap1 = ['hi','hello','bye'];

function arrayswap(swap,swap1){
  first = swap[0]
  swap[0] = swap[swap.length-1];
  swap[swap.length-1] = first

  first = swap1[0]
  swap1[0] = swap1[swap1.length-1];
  swap1[swap1.length-1] = first
}

console.log("Before swap: " + swap);
console.log("Before swap: " + swap1);
arrayswap(swap,swap1);
console.log("After swap: " + swap);
console.log("After swap: " + swap1);
