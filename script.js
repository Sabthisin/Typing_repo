const paragraphs = [
    "typing is a very useful skill in daily life it helps you finish work faster and with better accuracy when you practice every day your fingers learn the correct movement do not worry about speed at first focus on correct letters and smooth typing speed will grow naturally with practice",
    
    "practice typing slowly and clearly in the beginning press each key with control and attention keep your eyes on the screen and not on the keyboard small improvement every day gives big results later typing is like exercise for your brain and hands",
    
    "learning typing is simple when you stay consistent write small words first and then longer sentences try not to rush while learning. correct typing is more important than fast typing when your accuracy is high your speed will automatically improve",
    
    "many students improve typing by practicing ten to fifteen minutes daily short practice with full focus is better than long practice without attention relax your hands and sit straight while typing comfort helps you type better and longer",
    
    "good typing habits save a lot of time in study and work keep your fingers on the correct keys and move less read the sentence fully and then type smoothly avoid panic when you make mistakes correct them and continue typing calmly"
    ];
    

const quoteEl = document.getElementById("quote");
const inputEl = document.getElementById("input");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const startBtn = document.getElementById("startBtn");
const refreshBtn = document.getElementById("refreshBtn");

let time = 60;
let timer = null;
let currentText = "";

let totalCharsTyped = 0;
let totalCorrectChars = 0;

/* ---------- load sentence ---------- */

function loadParagraph() {
    currentText = paragraphs[Math.floor(Math.random() * paragraphs.length)];

    quoteEl.innerHTML = currentText
        .split("")
        .map(c => `<span>${c}</span>`)
        .join("");

    inputEl.value = "";
}

/* ---------- start ---------- */

startBtn.onclick = () => {
    resetAll();
    inputEl.disabled = false;
    inputEl.focus();
    loadParagraph();

    timer = setInterval(updateTime, 1000);
};

/* ---------- refresh ---------- */

refreshBtn.onclick = resetAll;

function resetAll() {
    clearInterval(timer);
    time = 60;
    totalCharsTyped = 0;
    totalCorrectChars = 0;

    timeEl.textContent = 60;
    wpmEl.textContent = 0;
    accuracyEl.textContent = 0;

    inputEl.value = "";
    inputEl.disabled = true;

    loadParagraph();
}

/* ---------- typing logic ---------- */

inputEl.addEventListener("input", () => {
    const typed = inputEl.value;
    const spans = quoteEl.querySelectorAll("span");

    let correctNow = 0;

    spans.forEach((span, index) => {
        const char = typed[index];

        if (char == null) {
            span.classList.remove("correct", "incorrect");
        }
        else if (char === span.innerText) {
            span.classList.add("correct");
            span.classList.remove("incorrect");
            correctNow++;
        } else {
            span.classList.add("incorrect");
            span.classList.remove("correct");
        }
    });

    totalCharsTyped++;
    totalCorrectChars += correctNow > totalCorrectChars ? 1 : 0;

    /* auto next sentence when finished */
    if (typed.length === currentText.length) {
        loadParagraph();
    }
});

/* ---------- timer ---------- */

function updateTime() {
    time--;
    timeEl.textContent = time;

    if (time <= 0) {
        clearInterval(timer);
        inputEl.disabled = true;

        /* final results only */
        const words = totalCharsTyped / 5;
        const wpm = Math.round(words);
        const accuracy = totalCharsTyped
            ? Math.round((totalCorrectChars / totalCharsTyped) * 100)
            : 0;

        wpmEl.textContent = wpm;
        accuracyEl.textContent = accuracy;
    }
}
