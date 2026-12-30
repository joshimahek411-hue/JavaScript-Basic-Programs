function checkNumber(number) {
  if (number > 0) {
    console.log(`${number} is Positive`);
  } else if (number < 0) {
    console.log(`${number} is Negative`);
  } else {
    console.log(`${number} is Zero`);
  }
}


checkNumber(5);   
checkNumber(-3); 
checkNumber(0);  