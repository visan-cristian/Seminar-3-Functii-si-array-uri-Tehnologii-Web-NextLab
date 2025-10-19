const censorText = (text, dictionary) => {
  const words = text.split(" ").filter((word) => word);

  const censoredWords = words.map((word) => {
    if (dictionary.indexOf(word) !== -1) {
      const len = word.length;
      if (len <= 2) return word[0] + "*".repeat(len - 1);
      return word[0] + "*".repeat(len - 2) + word[len - 1];
    }
    return word;
  });

  return censoredWords.join(" ");
};

const sampleText = "javascript este minunat";
const dictionary = ["este"];

console.log(censorText(sampleText, dictionary));
