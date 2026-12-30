function fibonacci(n) {
  let a = 0;
  let b = 1;
  const series = [];

  for (let i = 1; i <= n; i++) {
    series.push(a);
    const next = a + b;
    a = b;
    b = next;
  }

  console.log(`First ${n} Fibonacci numbers: ${series.join(", ")}`);
}


fibonacci(10);  
fibonacci(5);   
fibonacci(1);   