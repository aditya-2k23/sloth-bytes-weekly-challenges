export function removeLastVowel(sentence) {
  const VOWELS = ["a", "e", "i", "o", "u"];
  const words = sentence.split(" ");
  const result = words.map(word => {
    for (let j = word.length - 1; j >= 0; j--) {
      if (VOWELS.includes(word[j].toLowerCase())) {
        return word.slice(0, j) + word.slice(j + 1);
      }
    }
    return word;
  });
  return result.join(" ");
}
