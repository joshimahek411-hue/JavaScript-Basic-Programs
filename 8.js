function isPalindrome(number) {
  if (number < 0) {
    console.log(`${number} is Not a Palindrome`);
    return;
  }

  let num = number;
  let reversed = 0;

  while (num > 0) {
    reversed = reversed * 10 + (num % 10);
    num = Math.floor(num / 10);
  }

  if (reversed === number) {
    console.log(`${number} is a Palindrome`);
  } else {
    console.log(`${number} is Not a Palindrome`);
  }
}


isPalindrome(121);   
isPalindrome(1234);  
isPalindrome(7);     
isPalindrome(-121);  