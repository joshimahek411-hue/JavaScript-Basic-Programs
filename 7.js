function reverseNumber(number) {
  let num = Math.abs(number);
  let reversed = 0;

  while (num > 0) {
    reversed = reversed * 10 + (num % 10);
    num = Math.floor(num / 10);
  }

  if (number < 0) reversed = -reversed;
  console.log(`Reverse of ${number} = ${reversed}`);
}

// Example
reverseNumber(1234);  // Reverse of 1234 = 4321
reverseNumber(500);   // Reverse of 500 = 5
reverseNumber(-123);  // Reverse of -123 = -321