let currentTaam = null;
let currentMode = 'visual'; // יכול להיות 'visual' או 'audio'
let currentAudio = null;

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// צלילי פידבק קצרים להצלחה/כישלון
function playFeedbackSound(type) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    if (type === 'correct') {
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(600, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.2);
    } else {
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(300, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.3);
    }
}

// ניגון הקלטת הטעם
function playTaamAudio() {
    if (!currentTaam) return;
    
    // אם יש אודיו שמתנגן כרגע, נעצור אותו
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }
    
    // יצירת הנתיב לקובץ (נניח שכל הקבצים הם בפורמט m4a בתוך תיקיית audio)
    // אם אין לך קבצים בינתיים, הוספתי try/catch כדי שהאפליקציה לא תקרוס
    try {
        currentAudio = new Audio(`audio/${currentTaam.id}.m4a`);
        currentAudio.play().catch(e => {
            console.warn("Audio file not found or browser blocked playback. Add files to the 'audio' folder.");
        });
    } catch (e) {
        console.error(e);
    }
}

function switchMode(newMode) {
    currentMode = newMode;
    
    // עדכון המראה של התפריט
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
    if (newMode === 'visual') {
        document.getElementById('btn-mode-visual').classList.add('active');
    } else {
        document.getElementById('btn-mode-audio').classList.add('active');
    }
    
    // עצירת אודיו קיים
    if (currentAudio) {
        currentAudio.pause();
    }
    
    // טעינת שאלה חדשה בהתאם למצב
    loadNewQuestion();
}

function shuffleArray(array) {
    let newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// פונקציית עזר ליצירת הנראות של הטעם על האות א'
function getTaamDisplay(taamObj) {
    if (taamObj.name === "מונח לגרמיה") {
        return "א" + "\u05A3" + " \u05C0";
    }
    return "א" + taamObj.char;
}

function loadNewQuestion() {
    document.getElementById('feedback').innerHTML = '';
    
    currentTaam = taamim[Math.floor(Math.random() * taamim.length)];
    const taamBox = document.getElementById('taam-box');
    
    // הגדרת הקופסה המרכזית לפי המצב
    if (currentMode === 'visual') {
        taamBox.innerHTML = getTaamDisplay(currentTaam);
        taamBox.className = ''; // ללא קלאס מיוחד
    } else if (currentMode === 'audio') {
        taamBox.innerHTML = '<div class="play-btn" title="לחץ לשמיעה">▶️</div>';
        taamBox.querySelector('.play-btn').onclick = playTaamAudio;
        // ננגן אוטומטית כשהשאלה עולה
        setTimeout(playTaamAudio, 300);
    }

    // יצירת מערך תשובות
    let options = [currentTaam];
    let distractors = taamim.filter(t => t.id !== currentTaam.id);
    distractors = shuffleArray(distractors).slice(0, 3);
    options = options.concat(distractors);
    options = shuffleArray(options);

    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    
    // רינדור הכפתורים לפי המצב
    options.forEach(option => {
        const btn = document.createElement('button');
        
        if (currentMode === 'visual') {
            btn.textContent = option.name;
        } else if (currentMode === 'audio') {
            btn.textContent = getTaamDisplay(option);
            btn.classList.add('btn-taam-symbol'); // קלאס שמגדיל את הפונט
        }
        
        btn.onclick = () => checkAnswer(btn, option);
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(clickedBtn, selectedOption) {
    const isCorrect = selectedOption.id === currentTaam.id;
    const buttons = document.querySelectorAll('#options button');
    const feedbackDiv = document.getElementById('feedback');
    
    buttons.forEach(btn => btn.disabled = true);

    if (isCorrect) {
        playFeedbackSound('correct');
        clickedBtn.classList.add('btn-correct');
        feedbackDiv.innerHTML = '<span class="correct">✔ כל הכבוד!</span>';
    } else {
        playFeedbackSound('wrong');
        clickedBtn.classList.add('btn-wrong');
        feedbackDiv.innerHTML = '<span class="wrong">✘ טעות</span>';
        
        // סימון התשובה הנכונה
        buttons.forEach(btn => {
            // בדיקה שונה לפי המצב כדי למצוא את הכפתור הנכון
            if (currentMode === 'visual' && btn.textContent === currentTaam.name) {
                btn.classList.add('btn-correct');
            } else if (currentMode === 'audio' && btn.textContent === getTaamDisplay(currentTaam)) {
                btn.classList.add('btn-correct');
            }
        });
    }

    setTimeout(loadNewQuestion, 1800);
}

// אתחול
window.onload = loadNewQuestion;