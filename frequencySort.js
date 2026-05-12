// дана строка произвольной длины, содержащая символы в любом регистре.
// Требуется написать функцию, которая возвращает строку отсортированную а основании частоты повторения ее букв.
// Регистр и порядок следования имеет значение

const source = "Magnetohydrodynamically0000a"; // => '0000aaaayyynnooddllMgethrmic'

function frequencySort (string) {
  const hash = {};

  for (char of string) {
    hash[char] = (hash[char] || 0) + 1;
  }

  return Object.entries(hash)
    .sort((a, b) => b[1] - a[1])
    .map(([key, value]) => key.repeat(value))
    .join('')
}

console.log(frequencySort(source));