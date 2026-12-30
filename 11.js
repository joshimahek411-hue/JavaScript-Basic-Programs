function isPrime(number) {
  if (number <= 1) {
    console.log(`${number} is Not a Prime Number`);
    return;
  }

  let prime = true;

  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) {
      prime = false;
      break;
    }
  }

  if (prime) {
    console.log(`${number} is a Prime Number`);
  } else {
    console.log(`${number} is Not a Prime Number`);
  }
}


isPrime(7);   
isPrime(10);  
isPrime(2);   
isPrime(1);   
isPrime(0);   