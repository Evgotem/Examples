//recursive
function fact(n) {
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * fact(n - 1);
}

// stack
function fact2(n) {
  let stack = [[n, 1]];

  while (stack.length) {
    const [current, result] = stack.pop();

    if (current === 0 || current === 1) {
      return result;
    }
    stack.push([current - 1, result * current])
  }
}

// for
function fact3(n) {
  let result = 1;

  for (let i = 1; i<= n; i++) {
    result *= i;
  }

  return result;
}