const sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "JavaScript is a versatile programming language.",
  "Typing speed tests are fun and engaging.",
  "Practice makes perfect in typing.",
  "Speed and accuracy are essential in coding."
];

let currentSentence = "";
let startTime = null;
let isFinished = false;

const sentenceDisplay = document.getElementById('sentence');
const inputBox = document.getElementById('input-box');
const startButton = document.getElementById('start-button');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');

function selectSentence() {
  const idx = Math.floor(Math.random() * sentences.length);
  currentSentence = sentences[idx];
  sentenceDisplay.textContent = currentSentence;
}

startButton.onclick = () => {
  selectSentence();
  inputBox.disabled = false;
  inputBox.value = '';
  inputBox.focus();
  startButton.disabled = true;
  wpmDisplay.textContent = '0';
  accuracyDisplay.textContent = '100';
  startTime = null;
  isFinished = false;
};

inputBox.oninput = () => {
  if (startTime === null && inputBox.value.length > 0) {
    startTime = new Date();
  }

  // Highlight correct/incorrect as user types
  const enteredText = inputBox.value;
  let coloredText = '';
  for (let i = 0; i < currentSentence.length; i++) {
    if (i < enteredText.length) {
      if (enteredText[i] === currentSentence[i]) {
        coloredText += `<span style="color:green;">${currentSentence[i]}</span>`;
      } else {
        coloredText += `<span style="color:red;">${currentSentence[i]}</span>`;
      }
    } else {
      coloredText += currentSentence[i];
    }
  }
  sentenceDisplay.innerHTML = coloredText;

  if (!isFinished && enteredText === currentSentence) {
    let endTime = new Date();
    inputBox.disabled = true;
    startButton.disabled = false;
    isFinished = true;

    // WPM Calculation
    const timeTaken = (endTime - startTime) / 1000 / 60;
    const wordCount = currentSentence.trim().split(/\s+/).length;
    const wpm = Math.round(wordCount / timeTaken);
    wpmDisplay.textContent = wpm;

    // Accuracy Calculation
    let correctChars = 0;
    for (let i = 0; i < enteredText.length; i++) {
      if (enteredText[i] === currentSentence[i]) correctChars++;
    }
    const accuracy = Math.round((correctChars / currentSentence.length) * 100);
    accuracyDisplay.textContent = accuracy;
  }
};
