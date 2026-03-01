// Необходимо написать обертку для fetch, с возможностью "перезапроса" в случае неудачи.
// Функция должна принимать параметр-функцию, которая получает какой по счету перезапрос и возвращать количество мс
// до следующего перезапроса или false. Если функция вернула false, то Promise запроса режектится с исходной ошибкой.

fetchWithRetry(() => Promise.reject('Boom!'), {
  retry: (i) => {
    console.log(i)
    if (i < 5) {
      return i * 1e3;
    }
    return false;
  }
}).catch(console.error);

function fetchWithRetry(exec, opts = {}) {
  let i = 0;

  return innerExec();

  function innerExec() {
    return exec().catch((err) => {
      i++;

      if (opts.retry == null) {
        throw err;
      }

      const delay = opts.retry(i);

      switch (delay) {
        case true: return innerExec()
        case false: throw err;
        default: return new Promise(resolve => {
          setTimeout(() => resolve(innerExec()), delay);
        });
      }
    })
  }

}