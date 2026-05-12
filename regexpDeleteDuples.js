// Необходимо написать регулярное выражение, которое бы удаляло из строки любые дублирования подстрок из 1-го, 2-х или 3-х символов,
// которые идут подряд.

// 'abababbbabcabc'.replace(myRegExp, '') == 'abbabc'

function zip(str) {
  return str.replace(/([a-z]{1,3})\1+/g, '$1');
}

console.log(zip('abababbbabcabc'))
