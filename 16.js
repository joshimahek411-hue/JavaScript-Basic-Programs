function findFactors(number) {
  const n = Math.abs(number);

  if (n === 0) {
    console.log("0 na factors infinite hoy che.");
    return;
  }

  const factors = [];

  for (let i = 1; i <= n; i++) {
    if (n % i === 0) {
      factors.push(i);
    }
  }

  console.log(`Factors of ${number}: ${factors.join(", ")}`);
}


findFactors(12); 
findFactors(28); 
findFactors(17);  
findFactors(-10);