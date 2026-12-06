const inputEl = document.getElementById("inputpara");
const resultEl = document.getElementById("result");

function getText() {
  return inputEl.value;
}

function showResult(output) {
  resultEl.textContent = output;
}

function countVowels() {
  const matches = getText().match(/[aeiou]/gi);
  showResult(`Vowels: ${matches ? matches.length : 0}`);
}

function countConsonants() {
  const matches = getText().match(/[bcdfghjklmnpqrstvwxyz]/gi);
  showResult(`Consonants: ${matches ? matches.length : 0}`);
}

function countSpaces() {
  const matches = getText().match(/ /g);
  showResult(`Spaces: ${matches ? matches.length : 0}`);
}

function countLines() {
  const text = getText();
  const lines = text.length === 0 ? 0 : text.split(/\r\n|\r|\n/).length;
  showResult(`Lines: ${lines}`);
}

function toSmallCase() {
  showResult(getText().toLowerCase());
}

function toCapitalize() {
  showResult(getText().toUpperCase());
}

function toTitleCase() {
  const titleCased = getText()
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
  showResult(titleCased);
}

function checkPalindrome() {
  const cleaned = getText()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  if (!cleaned) {
    showResult("Please enter some text.");
    return;
  }
  const reversed = cleaned.split("").reverse().join("");
  showResult(
    cleaned === reversed ? "Yes, it is a Palindrome" : "No, not a Palindrome",
  );
}

function extractFirstWord() {
  const words = getText().trim().split(/\s+/);
  showResult(words[0] || "No words found");
}

function replaceSpacesWithHyphens() {
  showResult(getText().replace(/ /g, "-"));
}

function reverseCharacters() {
  showResult(getText().split("").reverse().join(""));
}

function sortWords() {
  const text = getText().trim();
  if (!text) {
    showResult("No words to sort");
    return;
  }
  const sorted = text
    .split(/\s+/)
    .sort((a, b) => a.localeCompare(b))
    .join(" ");
  showResult(sorted);
}
