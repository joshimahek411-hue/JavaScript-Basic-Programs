function calculate(choice, a, b) {
  switch (choice) {
    case 1:
      console.log(`${a} + ${b} = ${a + b}`);
      break;
    case 2:
      console.log(`${a} - ${b} = ${a - b}`);
      break;
    case 3:
      console.log(`${a} x ${b} = ${a * b}`);
      break;
    case 4:
      if (b === 0) {
        console.log("Error: Zero thi bhagakar na thay.");
      } else {
        console.log(`${a} / ${b} = ${a / b}`);
      }
      break;
    default:
      console.log("Invalid choice. 1 thi 4 vachche choose karo.");
  }
}


calculate(1, 10, 5); 
calculate(2, 10, 5);  
calculate(3, 10, 5);  
calculate(4, 10, 5);  
calculate(4, 10, 0);  