function isArmstrong(number) {
  if (number < 0) {
    console.log(`${number} is Not an Armstrong Number`);
    return;
  }

  const digits = String(number).length;
  let num = number;
  let sum = 0;

  while (num > 0) {
    const digit = num % 10;
    sum += Math.pow(digit, digits);
    num = Math.floor(num / 10);
  }

  if (sum === number) {
    console.log(`${number} is an Armstrong Number`);
  } else {
    console.log(`${number} is Not an Armstrong Number`);
  }
}


isArmstrong(153);   
isArmstrong(9474);  
isArmstrong(123);  
isArmstrong(0);     
