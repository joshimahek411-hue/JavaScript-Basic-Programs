function calculateGrade(name, marks) {
  
  let total = 0;

  for (let i = 0; i < marks.length; i++) {
    total += marks[i];
  }

  const percentage = total / marks.length; 
  let grade;

  if (percentage >= 90) {
    grade = "A+";
  } else if (percentage >= 80) {
    grade = "A";
  } else if (percentage >= 70) {
    grade = "B";
  } else if (percentage >= 60) {
    grade = "C";
  } else if (percentage >= 50) {
    grade = "D";
  } else if (percentage >= 35) {
    grade = "E";
  } else {
    grade = "F";
  }

  const result = percentage >= 35 ? "Pass" : "Fail";

  console.log(`Student: ${name}`);
  console.log(`Total Marks = ${total} / ${marks.length * 100}`);
  console.log(`Percentage = ${percentage.toFixed(2)}%`);
  console.log(`Grade = ${grade}`);
  console.log(`Result = ${result}`);
}


calculateGrade("Raj", [78, 85, 90, 66, 72]);
