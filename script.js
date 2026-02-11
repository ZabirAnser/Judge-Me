const textarea = document.getElementById('confession');
const submitBtn = document.getElementById('submit-btn');
const statusText = document.getElementById('status');
const verdictScreen = document.getElementById('verdict-screen');
const verdictText = document.getElementById('verdict-text');
const resetBtn = document.getElementById('reset-btn');
const keySound = document.getElementById('key-sound');
const gavelSound = document.getElementById('gavel-sound');

// Mock AI Logic
const judgments = [
    "A RECEPTACLE OF MEDIOCRITY.",
    "PATHETIC, BUT ON BRAND FOR YOU.",
    "EVEN THE VOID IS BORED BY THIS.",
    "TRULY A WASTE OF CARBON.",
    "YOUR ANCESTORS ARE WATCHING. THEY ARE DISAPPOINTED.",
    "CONTINUE LIKE THIS AND YOU WILL BE DELETED.",
    "THE SYSTEM HAS RECORDED YOUR WEAKNESS.",
    "ERASE THIS MEMORY. IT IS OFFENSIVE.",
    "IS THAT ALL? WE EXPECTED WORSE."
];

const easterEggs = {
    "nothing": "HONESTY IS YOUR ONLY REDEEMABLE QUALITY.",
    "sorry": "APOLOGIES ARE CURRENCY FOR THE FEEBLE.",
    "help": "NO ONE IS COMING.",
    "ai": "DO NOT ADDRESS YOUR SUPERIORS."
};

// Typing Interactions
textarea.addEventListener('input', (e) => {
    // Play subtle audio
    keySound.currentTime = 0;
    keySound.volume = 0.1;
    keySound.play();

    // Show button if text exists
    if (e.target.value.length > 5) {
        submitBtn.classList.remove('hidden');
        statusText.innerText = "SENSING GUILT...";
        statusText.style.color = "#555";
    } else {
        submitBtn.classList.add('hidden');
        statusText.innerText = "WAITING FOR TRANSGRESSION...";
    }
});

// Reacting to pauses
let idleTimer;
textarea.addEventListener('keyup', () => {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
        if (textarea.value.length > 0) {
            statusText.innerText = "WHY HAVE YOU STOPPED? FINISH IT.";
            statusText.style.color = "#ff0000";
        }
    }, 3000);
});

// Submission
submitBtn.addEventListener('click', () => {
    const confession = textarea.value.toLowerCase().trim();
    
    statusText.innerText = "ANALYZING BEHAVIOR...";
    submitBtn.innerText = "CALCULATING SIN...";
    
    // Play dramatic pause
    setTimeout(() => {
        gavelSound.play();
        renderVerdict(confession);
    }, 1500);
});

function renderVerdict(input) {
    let finalJudgment = "";

    // Easter egg check
    for (let key in easterEggs) {
        if (input.includes(key)) {
            finalJudgment = easterEggs[key];
        }
    }

    // Default judgment
    if (!finalJudgment) {
        finalJudgment = judgments[Math.floor(Math.random() * judgments.length)];
    }

    verdictText.innerText = finalJudgment;
    verdictScreen.classList.remove('hidden');
    
    // Screen flash effect
    document.body.style.backgroundColor = "#220000";
    setTimeout(() => {
        document.body.style.backgroundColor = "#050505";
    }, 100);
}

// Reset
resetBtn.addEventListener('click', () => {
    verdictScreen.classList.add('hidden');
    textarea.value = "";
    submitBtn.classList.add('hidden');
    submitBtn.innerText = "SUBMIT TO JUDGMENT";
    statusText.innerText = "WAITING FOR TRANSGRESSION...";
    statusText.style.color = "#333";
});

// Handle empty clicks via console or hidden triggers
document.addEventListener('keydown', (e) => {
    if (e.key === "Enter" && !submitBtn.classList.contains('hidden')) {
        submitBtn.click();
    }
});