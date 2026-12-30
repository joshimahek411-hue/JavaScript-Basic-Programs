function isPerfect(number) {
  if (number <= 1) {
    console.log(`${number} is Not a Perfect Number`);
    return;
  }

  let sum = 0;

  for (let i = 1; i < number; i++) {
    if (number % i === 0) {
      sum += i;
    }
  }

  if (sum === number) {
    console.log(`${number} is a Perfect Number`);
  } else {
    console.log(`${number} is Not a Perfect Number`);
  }
}


isPerfect(6);   
isPerfect(28);   
isPerfect(12);  
isPerfect(496); 