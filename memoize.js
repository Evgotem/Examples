let callCount = 0;

const sum = (a, b) => {
  callCount += 1;
  return a + b;
};

function memoize (fn) {

  const cache = {};

  return function(...args){
    const params = args.toString();

    if (cache[params] != null) {
      return cache[params];
    } else {
      const res = fn(...args);
      cache[params] = res;

      return res;
    }
  }
}

const memoizedSum = memoize(sum);
// console.log(memoizedSum(2, 2)); // "call" - returns 4. sum() was called as (2, 2) was not seen before.
// console.log(memoizedSum(2, 2)); // "call" - returns 4. However sum() was not called because the same inputs were seen before.
// console.log('callCount', callCount);
// // "getCallCount" - total call count: 1
// console.log(memoizedSum(1, 2)); // "call" - returns 3. sum() was called as (1, 2) was not seen before.
// console.log('callCount', callCount);
// // "getCallCount" - total call count: 2
//
//
// console.log(memoizedSum(0, 0))
// console.log(memoizedSum(0, 0))
// // "getCallCount" - total call count: 1
// console.log('callCount', callCount);

console.log(memoizedSum(101, 1))
console.log(memoizedSum(10, 11))
// "getCallCount" - total call count: 2
console.log('callCount', callCount);