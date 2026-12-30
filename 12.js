function primesUpToN(n) {
  const primes = [];

  for (let num = 2; num <= n; num++) {
    let prime = true;

    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) {
        prime = false;
        break;
      }
    }

    if (prime) primes.push(num);
  }

  console.log(`Prime numbers from 1 to ${n}: ${primes.join(", ")}`);
}


primesUpToN(20);  
primesUpToN(50);  