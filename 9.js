function sumOfDigits(number) {
  let num = Math.abs(number);
  let sum = 0;

  while (num > 0) {
    sum += num % 10;
    num = Math.floor(num / 10);
  }

  console.log(`Sum of digits of ${number} = ${sum}`);
}

sumOfDigits(1234); 
sumOfDigits(999);  
sumOfDigits(-45);  
sumOfDigits(0);     