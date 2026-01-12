let score1 = 501;
let score2 = 501;
let activePlayer = 1;
let throwCount = 0;

const score1El = document.getElementById("score1");
const score2El = document.getElementById("score2");
const activePlayerEl = document.getElementById("activePlayer");
const throwsEl = document.getElementById("throws");
const manualInput = document.getElementById("manualInput");
function applyScore(points) {
  if (activePlayer === 1) {
    if (score1 - points < 0) return;
    score1 -= points;
    score1El.innerText = score1;
  } else {
    if (score2 - points < 0) return;
    score2 -= points;
    score2El.innerText = score2;
  }

  throwCount++;
  throwsEl.innerText = throwCount;

  if (throwCount === 3) {
    switchPlayer();
  }
}
function switchPlayer() {
  activePlayer = activePlayer === 1 ? 2 : 1;
  activePlayerEl.innerText = "Spelare " + activePlayer;
  throwCount = 0;
  throwsEl.innerText = throwCount;
}
document.getElementById("manualBtn").onclick = () => {
  const value = parseInt(manualInput.value);
  if (isNaN(value) || value < 0) return;
  applyScore(value);
  manualInput.value = "";
};
const voiceBtn = document.getElementById("voiceBtn");
const voiceText = document.getElementById("voiceText");

const recognition = new webkitSpeechRecognition();
recognition.lang = "sv-SE";

voiceBtn.onclick = () => {
  recognition.start();
};

recognition.onresult = (event) => {
  const speech = event.results[0][0].transcript.toLowerCase();
  voiceText.innerText = "Du sa: " + speech;
  handleVoiceScore(speech);
};
function handleVoiceScore(speech) {
  const numberMap = {
    "ett": 1,
    "två": 2,
    "tre": 3,
    "fyra": 4,
    "fem": 5,
    "sex": 6,
    "sju": 7,
    "åtta": 8,
    "nio": 9,
    "tio": 10,
    "tjugo": 20
  };

  let base = null;
  for (let word in numberMap) {
    if (speech.includes(word)) {
      base = numberMap[word];
      break;
    }
  }

  if (base === null) {
    voiceText.innerText += " (förstod ej – använd manuell input)";
    return;
  }

  let multiplier = 1;
  if (speech.includes("dubbel")) multiplier = 2;
  if (speech.includes("trippel")) multiplier = 3;

  applyScore(base * multiplier);
}
