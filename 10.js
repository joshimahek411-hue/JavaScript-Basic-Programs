function countDigits(number) {
  let num = Math.abs(number);
  let count = 0;

  if (num === 0) {
    count = 1;
  }

  while (num > 0) {
    count++;
    num = Math.floor(num / 10);
  }

  console.log(`Number of digits in ${number} = ${count}`);
}


countDigits(12345);  
countDigits(-987);   
countDigits(0);     