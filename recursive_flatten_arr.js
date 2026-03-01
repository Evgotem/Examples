const arr = [1, 2, ['3', null, 4, ['5', 'test', 5, [null, null, 5]]]];

const flattenArr = (arr) => {
  const result = [];

  arr.forEach((element) => {
    if (Array.isArray(element)) {
      result.push(...flattenArr(element));
    } else {
      result.push(element);
    }
  });

  return result;
};

console.log('flat 1', flattenArr(arr));

// вариант через flat, Infinity - уровень вложенности
console.log('flat 2', arr.flat(Infinity));
