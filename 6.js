//Factorial Calculator
const number = Number(prompt("Enter a number:"));

if (number < 0 || !Number.isInteger(number)) {
  console.log(`Please enter a whole number, 0 or more.`);
} else {
  let factorial = 1;

  for (let i = 1; i <= number; i++) {
    factorial = factorial * i;
  }

  console.log(`Factorial of ${number} is ${factorial}`);
}