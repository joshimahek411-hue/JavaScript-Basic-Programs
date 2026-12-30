function greatest(a, b, c) {
  if (a >= b && a >= c) {
    console.log(`${a} is the greatest`);
  } else if (b >= a && b >= c) {
    console.log(`${b} is the greatest`);
  } else {
    console.log(`${c} is the greatest`);
  }
}


greatest(10, 25, 15);  
greatest(-5, -2, -9);  
greatest(7, 7, 3);     