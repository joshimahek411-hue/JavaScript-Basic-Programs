function countEvenOdd(numbers) {
  let even = 0;
  let odd = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      even++;
    } else {
      odd++;
    }
  }

  console.log(`Numbers: ${numbers.join(", ")}`);
  console.log(`Even count = ${even}`);
  console.log(`Odd count = ${odd}`);
}


countEvenOdd([1, 2, 3, 4, 5, 6, 7]);
countEvenOdd([10, 20, 30]);
