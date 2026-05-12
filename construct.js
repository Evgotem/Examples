function construct(str1, str2) {
  const obj = {};


  for (let i = 0; i < str2.length; i++) {
    // obj[str2[i]] = (obj[str2[i]] ?? 0) + 1
    if (obj[str2[i]]) {
      obj[str2[i]]++
    } else {
      obj[str2[i]] = 1;
    }
  }

  for (let i = 0; i < str1.length; i++) {
    if (obj[str1[i]]) {
      obj[str1[i]]--
    } else {
      return false;
    }
  }

  return true
}

console.log(construct("aa","ab"));
// Input: ransomNote = "a", magazine = "b"
// Output: false
// Example 2:

// Input: ransomNote = "aa", magazine = "ab"
// Output: false
// Example 3:

// Input: ransomNote = "aa", magazine = "aab"
// Output: true


// Input: ransomNote = "aahdf", magazine = "aabhhkfdfd"
// Output: true

// Input: ransomNote = "aaahdf", magazine = "aabhhkfdfd"
// Output: false