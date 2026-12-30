//Sum of Natural Numbers
function sumOfNatural(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  console.log(`Sum of first ${n} natural numbers = ${sum}`);
}


sumOfNatural(5);   
sumOfNatural(10); 