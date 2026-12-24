const textContainer = document.getElementById("text-container");
const hiddenTextInput = document.getElementById("hidden-text-input");
const endText = document.getElementById("end-text");
const restartButton = document.getElementById("restart-button");
const retrySameButton = document.getElementById("retry-same-button");
const playAgainButton = document.getElementById("play-again-button");
const scoreboard = document.getElementById("scoreboard");
const timer = document.getElementById("timer");
const timeButtons = document.querySelectorAll(".time-buttons");
const textTypeButtons = document.querySelectorAll(".text-type-buttons");
const finishTimeText = document.getElementById("finish-time-text");
const startTypingText = document.getElementById("start-typing-text");
const congrats = document.getElementById("congrats");
const textTypeSelectBox = document.querySelector(".text-type-select-box");
const timeSelectBox = document.querySelector(".time-select-box");
const netWpmText = document.getElementById("net-wpm-text");
const rawWpmText = document.getElementById("raw-wpm-text");
const endResultBox = document.getElementById("end-result-box");
const timeIsUpText = document.getElementById("time-is-up-text");

let pressCount = 0;
let selectedTime = parseInt(localStorage.getItem("selectedTime"), 10) || 30;
let selectedTextType = localStorage.getItem("selectedTextType") || "Quotes";
let timeLeft = selectedTime;
let countdown;
let elapsedTime = 0;
let percentage = 0;
let letters = [];
let currentIndex = 0;

function updateCaret() {
  letters.forEach(letter => letter.classList.remove("current-caret"));

  if (letters[currentIndex]) {
    letters[currentIndex].classList.add("current-caret");

    const rect = letters[currentIndex].getBoundingClientRect();
    hiddenTextInput.style.top = `${rect.top}px`;
    hiddenTextInput.style.left = `${rect.left}px`;

    letters[currentIndex].scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest"
    });
  }
}

function resetTest(loadNewText = false) {
  clearInterval(countdown);
  countdown = null;

  pressCount = 0;
  timeLeft = selectedTime;
  elapsedTime = 0;
  percentage = 0;
  currentIndex = 0;

  hiddenTextInput.value = "";
  hiddenTextInput.readOnly = false;
  textContainer.style.filter = "none";
  if (endResultBox.open) {
    endResultBox.close();
  }

  timer.style.display = "";
  timer.style.color = "";
  timer.style.fontWeight = "";
  timer.style.fontSize = "";
  timer.textContent = "";
  startTypingText.style.display = "";
  endText.textContent = "";
  finishTimeText.textContent = "";
  congrats.textContent = "";
  timeIsUpText.textContent = "";
  scoreboard.textContent = "";
  netWpmText.textContent = "";
  rawWpmText.textContent = "";

  textTypeSelectBox.style.pointerEvents = "";
  timeSelectBox.style.pointerEvents = "";

  if (loadNewText) {
    loadText(selectedTextType);
  } else {
    letters.forEach((letter) => {
      letter.classList.remove("correct", "incorrect", "current-caret");
    });
    updateCaret();
  }

  hiddenTextInput.focus({ preventScroll: true });
}

function canDeleteBack() {
  if (currentIndex === 0) return false;

  const prevChar = letters[currentIndex - 1];
  const isSpace = prevChar.textContent === "\u00A0" || prevChar.textContent === " ";

  if (isSpace && prevChar.classList.contains("correct")) {
    let i = currentIndex - 2;
    while (i >= 0 && letters[i].textContent !== "\u00A0" && letters[i].textContent !== " ") {
      if (letters[i].classList.contains("incorrect")) {
        return true;
      }
      i--;
    }
    return false;
  }

  return true;
}

function startTimer() {
  if (pressCount > 0) return;

  pressCount++;
  textTypeSelectBox.style.pointerEvents = "none";
  timeSelectBox.style.pointerEvents = "none";
  timer.style.color = "#e2b714";
  timer.style.fontWeight = "bold";
  timer.style.fontSize = "30px";
  timer.textContent = `${timeLeft}`;

  countdown = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(countdown);
      timer.textContent = "Time is up!";
      endResultBox.showModal();

      const incorrectAmount = document.getElementsByClassName("incorrect").length;
      const correctAmount = document.getElementsByClassName("correct").length;
      const typedAmount = correctAmount + incorrectAmount;
      percentage = typedAmount > 0 ? Math.round((correctAmount * 100) / typedAmount) : 0;

      hiddenTextInput.readOnly = true;
      textContainer.style.filter = "blur(3px)";

      const netWpm = Math.max(0, Math.round((((typedAmount / 5) - (incorrectAmount / 5)) * 60) / selectedTime * 100) / 100);
      const rawWpm = Math.round((typedAmount / 5) * (60 / selectedTime));

      timeIsUpText.textContent = `Sorry, time is up :(`;
      scoreboard.textContent = `${correctAmount}/${typedAmount} (${percentage}%) Correct`;
      netWpmText.textContent = `Net Words per Minute (WPM): ${netWpm} [Incorrect words are not included]`;
      rawWpmText.textContent = `Raw Words per Minute (WPM): ${rawWpm} [All keystrokes are calculated]`;
    } else {
      timeLeft--;
      timer.textContent = `${timeLeft}`;
    }
  }, 1000);
}

async function getQuotesText() {
  try {
    const url = `/data/quotes/english.json`;
    const response = await fetch(url);
    const textData = await response.json();
    const textArray = textData.quotes;
    const randomTextIndex = Math.floor(Math.random() * textArray.length);
    const loadedText = textArray[randomTextIndex].text;

    return loadedText;

  } catch (error) {
    console.error("An error occurred!", error);
  }
}

async function getRandomWordsText() {
  try {
    const url = `/data/words/english_1k.json`;
    const response = await fetch(url);
    const textData = await response.json();
    const selectedWordsArray = [];
    const textArray = textData.words;
    let selectedRandomWord;

    for (let i = 0; i < 30; i++) {
      const randomTextIndex = Math.floor(Math.random() * textArray.length);
      selectedRandomWord = textArray[randomTextIndex];
      selectedWordsArray.push(selectedRandomWord);
    }

    return selectedWordsArray.join(" ").trim();

  } catch (error) {
    console.error("An error occurred!", error);
  }
}

function renderWords(text) {
  const wordsArray = text.split(' ');

  textContainer.innerHTML = wordsArray.map((word, index) => {
    let lettersSplitted = word.split('').map(letter => {
      return `<span class="letter">${letter}</span>`;
    }).join("");

    if (index < wordsArray.length - 1) {
      lettersSplitted += `<span class="letter">&nbsp;</span>`;
    }

    return `<div class="word">${lettersSplitted}</div>`;
  }).join("");

  letters = document.querySelectorAll(".letter");

  updateCaret();
}

async function loadText(textType) {
  let selectedText;

  if (textType === "Quotes") {
    selectedText = await getQuotesText();
  } else if (textType === "Random Words") {
    selectedText = await getRandomWordsText();
  } else {
    selectedText = await getQuotesText();
  }

  renderWords(selectedText);
}

document.addEventListener("DOMContentLoaded", () => {
  hiddenTextInput.focus({ preventScroll: true });

  textTypeButtons.forEach((btn) => {
    if (btn.textContent === selectedTextType) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  timeButtons.forEach((btn) => {
    if (parseInt(btn.textContent, 10) === selectedTime) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  loadText(selectedTextType);
});

textContainer.addEventListener("click", () => {
  if (!endResultBox.open) {
    hiddenTextInput.focus({ preventScroll: true });
  }
});

hiddenTextInput.addEventListener("input", () => {
  if (hiddenTextInput.readOnly) {
    return;
  }

  startTypingText.style.display = "none";
  const inputValue = hiddenTextInput.value;
  const currentLetterSpan = letters[currentIndex];
  if (inputValue.length > currentIndex) {
    startTimer();

    const typedChar = inputValue[currentIndex];
    const targetChar = currentLetterSpan.textContent;

    if (typedChar === targetChar || (typedChar === " " && targetChar === "\u00A0")) {
      currentLetterSpan.classList.add("correct");
    } else {
      currentLetterSpan.classList.add("incorrect");
    }

    currentIndex++;

    updateCaret();

    if (letters.length === currentIndex) {
      clearInterval(countdown);

      elapsedTime = selectedTime - timeLeft;

      hiddenTextInput.readOnly = true;

      textContainer.style.filter = "blur(3px)";
      endText.textContent = "You have completed the test.";
      finishTimeText.textContent = `Completed in ${elapsedTime} seconds.`;
      timer.style.display = "none";
      congrats.textContent = "Congratulations! You have completed the test in time!";
      confetti({ count: 2500, position: { x: window.innerWidth / 2, y: window.innerHeight / 2 } });

      endResultBox.showModal();

      const incorrectAmount = document.getElementsByClassName("incorrect").length;
      const correctAmount = document.getElementsByClassName("correct").length;
      const totalAmount = letters.length;
      const safeElapsed = Math.max(elapsedTime, 1);
      const netWpm = Math.max(0, Math.round((((totalAmount / 5) - (incorrectAmount / 5)) * 60) / safeElapsed));
      const rawWpm = Math.round((totalAmount / 5) * (60 / safeElapsed));

      percentage = Math.round((correctAmount * 100) / totalAmount);
      scoreboard.textContent = `${correctAmount}/${totalAmount} (${percentage}%) Correct`;
      netWpmText.textContent = `Net Words per Minute (WPM): ${netWpm} [Incorrect words are not included]`;
      rawWpmText.textContent = `Raw Words per Minute (WPM): ${rawWpm} [All keystrokes are calculated]`;
    }
  }
});

hiddenTextInput.addEventListener("keydown", (event) => {
  if (hiddenTextInput.readOnly) {
    event.preventDefault();
    return;
  }

  if (event.key === "Backspace") {
    event.preventDefault();

    if (timeLeft < 0 || currentIndex === letters.length) {
      return;
    }

    if (!canDeleteBack()) {
      return;
    }

    if (event.ctrlKey || event.metaKey) {
      if (currentIndex > 0 && (letters[currentIndex - 1].textContent === "\u00A0" || letters[currentIndex - 1].textContent === " ")) {
        currentIndex--;
        letters[currentIndex].classList.remove("correct", "incorrect");
      }

      while (currentIndex > 0 && letters[currentIndex - 1].textContent !== "\u00A0" && letters[currentIndex - 1].textContent !== " ") {
        currentIndex--;
        letters[currentIndex].classList.remove("correct", "incorrect");
      }

      hiddenTextInput.value = hiddenTextInput.value.slice(0, currentIndex);
      updateCaret();
      return;
    }

    currentIndex--;
    letters[currentIndex].classList.remove("correct", "incorrect");
    hiddenTextInput.value = hiddenTextInput.value.slice(0, currentIndex);
    updateCaret();
  }
});

restartButton.addEventListener("click", () => {
  resetTest(false);
});

if (retrySameButton) {
  retrySameButton.addEventListener("click", () => {
    resetTest(false);
  });
}

playAgainButton.addEventListener("click", () => {
  resetTest(true);
});

timeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (pressCount > 0 || hiddenTextInput.readOnly) {
      return;
    } else {
      timeButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      selectedTime = parseInt(button.textContent, 10);
      localStorage.setItem("selectedTime", selectedTime);
      timeLeft = selectedTime;
    }
  });
});

textTypeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (pressCount > 0 || hiddenTextInput.readOnly) {
      return;
    } else {
      textTypeButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      selectedTextType = button.textContent;
      localStorage.setItem("selectedTextType", selectedTextType);
      loadText(selectedTextType);
    }
  });
});

const themeToggle = document.getElementById("theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

const sunIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  themeToggle.innerHTML = theme === "light" ? moonIcon : sunIcon;
  if (themeMeta) {
    themeMeta.setAttribute("content", theme === "light" ? "#f8f9fa" : "#1e2024");
  }
}

const savedTheme = localStorage.getItem("theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "light" ? "dark" : "light");
  if (!endResultBox.open) {
    hiddenTextInput.focus({ preventScroll: true });
  }
});

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const controlButtons = document.querySelectorAll(".text-type-btn, .time-btn");

controlButtons.forEach((btn) => {
  btn.addEventListener("mousedown", (e) => {
    e.preventDefault();
  });
});