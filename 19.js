function verifyPin(correctPin, attempts) {
 
  const maxAttempts = 3;

  for (let i = 0; i < maxAttempts; i++) {
    if (attempts[i] === correctPin) {
      console.log("PIN correct. Access granted.");
      return;
    }

    const left = maxAttempts - (i + 1);
    if (left > 0) {
      console.log(`Wrong PIN. ${left} attempt(s) left.`);
    }
  }

  console.log("Card blocked. 3 wrong attempts.");
}


verifyPin(1234, [1111, 2222, 1234]);

verifyPin(1234, [1111, 2222, 3333]);
