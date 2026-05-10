// Ребенок поднимается по лестнице из n ступеней. За один шаг он может
// переместиться на одну, две или три ступеньки. Найдите количество
// возможных вариантов перемещения ребенка по лестнице.

function solve(n) {
  if (n < 0) return 0;
  if (n === 0) return 1;
  return solve(n - 1) + solve(n - 2) + solve(n - 3);
}

function solveMemo(n, cache = []) {
  if (n < 0) return 0;

  if (!cache[n]) {
    if (n === 0) {
      cache[n] = 1;
    } else {
      cache[n] = solveMemo(n - 1, cache) + solveMemo(n - 2, cache) + solveMemo(n - 3, cache)
    }
  }

  return cache[n];
}