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

const test_obj = {
  a: {
    l: {u: 8},
    b: 1
  },
  c: {
    d: 2,
    e: {f: 7}
  },
  j: 4
}

//рекурсия
function log(obj) {
  for (let key in obj) {
    const val = obj[key];

    if (typeof val === 'number') {
      console.log('обход в глубину', val);
    } else {
      log(val);
    }
  }
}

log(test_obj)

//очередь

function log_queue(obj) {
  const queue = [obj];

  while (queue.length) {
    const local_obj = queue.shift();

    for (let key in local_obj) {
      const val = local_obj[key];

      if (typeof val === 'number') {
        console.log('обход в ширину', val);
      } else {
        queue.push(val);
      }
    }
  }
}

log_queue(test_obj)

function log_stack(obj) {
  const stack = [obj];

  while (stack.length) {
    const current = stack.pop(); // Берем последний элемент (LIFO)

    for (let key in current) {
      const val = current[key];

      if (typeof val === 'number') {
        console.log('обход через стек', val);
      } else {
        stack.push(val); // Добавляем вложенный объект в стек
      }
    }
  }
}

log_stack(test_obj);