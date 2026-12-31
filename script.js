
 // =====================================
 // SNOW EFFECT
 // =====================================

const snow = document.getElementById("snow");

for (let i = 0; i < 65; i++) {
    const flake = document.createElement("span");

    flake.className = "snowflake";
    flake.textContent = "❄";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (Math.random() * 9 + 5) + "px";
    flake.style.animationDuration = (Math.random() * 8 + 7) + "s";
    flake.style.animationDelay = Math.random() * 10 + "s";

    snow.appendChild(flake);
}


// =====================================
// GIFT CARD
// =====================================

const giftModal = document.getElementById("giftModal");
const openGiftBtn = document.getElementById("openGift");
const closeModalBtn = document.getElementById("closeModal");

openGiftBtn.addEventListener("click", () => {
    giftModal.classList.add("show");
});

closeModalBtn.addEventListener("click", () => {
    giftModal.classList.remove("show");
});

giftModal.addEventListener("click", (event) => {
    if (event.target === giftModal) {
        giftModal.classList.remove("show");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        giftModal.classList.remove("show");
    }
});


// =====================================
// TRANSLATION
// =====================================

let currentLanguage = "en";

const translations = {
    en: {
        navHome: "Home",
        navCelebration: "Celebration",
        navGift: "Your Gift",

        eyebrow: '<span></span> A NEW CHAPTER BEGINS <span></span>',
        mainTitle: 'Happy <span>New Year</span>',
        mainSubtitle: "To my favorite people ♡",

        mainMessage:
            "May this new year bring us endless happiness, beautiful memories, unexpected blessings, and countless reasons to smile.",

        arabicMessage:
            "A new year filled with joy, peace, and beautiful moments worth sharing together.",

        bottomCaption:
            'MADE WITH LOVE <span>♥</span> FOR MY FAVORITE PEOPLE',

        giftEyebrow: "✦ A LITTLE SURPRISE ✦",
        giftTitle: "A Gift From My Heart",
        giftDescription: "Something special is waiting for you...",
        openGift: "OPEN YOUR GIFT",

        modalTitle: "A Wish For You",

        modalMessage:
            "May your days be brighter, your heart lighter, and your dreams closer than ever. May we always find reasons to laugh together and create beautiful memories.",

        modalGreeting: "Happy New Year ♡",
        modalFooter: "WITH LOVE, ALWAYS",

        footerText: "A LITTLE CELEBRATION, A LOT OF LOVE"
    },

    ar: {
        navHome: "الرئيسية",
        navCelebration: "الاحتفال",
        navGift: "هديتك",

        eyebrow: '<span></span> بداية فصل جديد <span></span>',
        mainTitle: 'عام <span>جديد سعيد</span>',
        mainSubtitle: "إلى صديقاتي المفضلات ♡",

        mainMessage:
            "أتمنى أن تحمل لنا هذه السنة سعادة لا تنتهي وذكريات جميلة ومفاجآت سعيدة وأسباباً كثيرة للابتسام.",

        arabicMessage:
            "سنة جديدة مليئة بالفرح والطمأنينة واللحظات الجميلة التي تستحق أن نعيشها معاً.",

        bottomCaption:
            'صُنعت بكل حب <span>♥</span> لأجمل صديقات',

        giftEyebrow: "✦ مفاجأة صغيرة ✦",
        giftTitle: "هدية من القلب",
        giftDescription: "هناك شيء جميل ينتظركن...",
        openGift: "افتحي هديتك",

        modalTitle: "أمنية لكنّ",

        modalMessage:
            "أتمنى أن تكون أيامكن أكثر إشراقاً وقلوبكن أكثر طمأنينة وأحلامكن أقرب من أي وقت مضى. وأن نجد دائماً أسباباً لنضحك معاً ونصنع ذكريات جميلة.",

        modalGreeting: "سنة جديدة سعيدة ♡",
        modalFooter: "بكل الحب دائماً",

        footerText: "احتفال صغير والكثير من الحب"
    }
};


function translatePage() {
    currentLanguage = currentLanguage === "en" ? "ar" : "en";

    const t = translations[currentLanguage];

    document.getElementById("navHome").textContent = t.navHome;
    document.getElementById("navCelebration").textContent = t.navCelebration;
    document.getElementById("navGift").textContent = t.navGift;

    document.getElementById("eyebrow").innerHTML = t.eyebrow;
    document.getElementById("mainTitle").innerHTML = t.mainTitle;
    document.getElementById("mainSubtitle").textContent = t.mainSubtitle;

    document.getElementById("mainMessage").textContent = t.mainMessage;
    document.getElementById("arabicMessage").textContent = t.arabicMessage;

    document.getElementById("bottomCaption").innerHTML = t.bottomCaption;

    document.getElementById("giftEyebrow").textContent = t.giftEyebrow;
    document.getElementById("giftTitle").textContent = t.giftTitle;
    document.getElementById("giftDescription").textContent = t.giftDescription;
    document.getElementById("openGift").textContent = t.openGift;

    document.getElementById("modalTitle").textContent = t.modalTitle;
    document.getElementById("modalMessage").textContent = t.modalMessage;
    document.getElementById("modalGreeting").textContent = t.modalGreeting;
    document.getElementById("modalFooter").textContent = t.modalFooter;

    document.getElementById("footerText").textContent = t.footerText;

    document.documentElement.lang = currentLanguage;
    document.documentElement.dir =
        currentLanguage === "ar" ? "rtl" : "ltr";

    document.getElementById("translateBtn").textContent =
        currentLanguage === "ar" ? "English" : "عربي";
}

document.getElementById("translateBtn").addEventListener(
    "click",
    translatePage
);


// =====================================
// MAGICAL CHRISTMAS MUSIC
// Original Piano & Soft Bells
// =====================================

let audioContext = null;
let masterVolume = null;
let musicTimer = null;
let musicPlaying = false;
let musicStep = 0;

const NOTES = {
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    G4: 392.00,
    A4: 440.00,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    G5: 783.99,
    A5: 880.00,
    C6: 1046.50,
    D6: 1174.66,
    E6: 1318.51
};

const melody = [
    "E5", "G5", "C6", "G5",
    "E5", "D5", "C5", null,
    "D5", "G5", "A5", "G5",
    "E5", "D5", "C5", null,

    "E5", "G5", "C6", "D6",
    "E6", "D6", "C6", "G5",
    "A5", "G5", "E5", "D5",
    "C5", null, "G5", null
];

const chords = [
    ["C4", "E4", "G4"],
    ["G4", "D4", "G4"],
    ["A4", "E4", "A4"],
    ["C4", "E4", "G4"]
];


// SOFT PIANO

function playPiano(frequency, duration = 1.2) {
    if (!audioContext || !masterVolume) return;

    const now = audioContext.currentTime;

    const oscillator = audioContext.createOscillator();
    const harmonic = audioContext.createOscillator();
    const volume = audioContext.createGain();
    const harmonicVolume = audioContext.createGain();

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(frequency, now);

    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(frequency * 2, now);

    harmonicVolume.gain.value = 0.18;

    volume.gain.setValueAtTime(0.0001, now);
    volume.gain.linearRampToValueAtTime(0.11, now + 0.025);
    volume.gain.exponentialRampToValueAtTime(
        0.001,
        now + duration
    );

    oscillator.connect(volume);
    harmonic.connect(harmonicVolume);
    harmonicVolume.connect(volume);
    volume.connect(masterVolume);

    oscillator.start(now);
    harmonic.start(now);

    oscillator.stop(now + duration);
    harmonic.stop(now + duration);
}


// MAGICAL BELLS

function playBell(frequency) {
    if (!audioContext || !masterVolume) return;

    const now = audioContext.currentTime;

    const bell = audioContext.createOscillator();
    const overtone = audioContext.createOscillator();
    const volume = audioContext.createGain();
    const overtoneVolume = audioContext.createGain();

    bell.type = "sine";
    bell.frequency.value = frequency;

    overtone.type = "sine";
    overtone.frequency.value = frequency * 2.76;

    overtoneVolume.gain.value = 0.22;

    volume.gain.setValueAtTime(0.0001, now);
    volume.gain.linearRampToValueAtTime(0.12, now + 0.015);
    volume.gain.exponentialRampToValueAtTime(
        0.001,
        now + 2.2
    );

    bell.connect(volume);
    overtone.connect(overtoneVolume);
    overtoneVolume.connect(volume);
    volume.connect(masterVolume);

    bell.start(now);
    overtone.start(now);

    bell.stop(now + 2.3);
    overtone.stop(now + 2.3);
}


// MUSIC SEQUENCE

function playMusicStep() {
    if (!musicPlaying) return;

    const note = melody[musicStep];

    if (note) {
        playPiano(NOTES[note], 1.1);
    }

    if (musicStep % 4 === 0) {
        const bellNotes = ["C6", "G5", "E6", "D6"];

        const bellNote =
            bellNotes[Math.floor(musicStep / 4) % bellNotes.length];

        playBell(NOTES[bellNote]);
    }

    if (musicStep % 8 === 0) {
        const chord =
            chords[Math.floor(musicStep / 8) % chords.length];

        chord.forEach((chordNote, index) => {
            setTimeout(() => {
                if (musicPlaying) {
                    playPiano(NOTES[chordNote], 2);
                }
            }, index * 90);
        });
    }

    musicStep = (musicStep + 1) % melody.length;
}


// START MUSIC

async function startMusic() {
    try {
        if (!audioContext) {
            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            if (!AudioContextClass) {
                console.warn("Your browser does not support audio.");
                return;
            }

            audioContext = new AudioContextClass();

            masterVolume = audioContext.createGain();
            masterVolume.gain.value = 0.65;
            masterVolume.connect(audioContext.destination);
        }

        await audioContext.resume();

        if (musicPlaying) return;

        musicPlaying = true;
        musicStep = 0;

        const musicButton = document.getElementById("musicBtn");

        musicButton.textContent = "♫";
        musicButton.classList.add("music-active");

        playMusicStep();

        musicTimer = setInterval(playMusicStep, 520);

    } catch (error) {
        console.error("Music error:", error);
    }
}


// STOP MUSIC

function stopMusic() {
    musicPlaying = false;

    clearInterval(musicTimer);
    musicTimer = null;

    const musicButton = document.getElementById("musicBtn");

    musicButton.textContent = "♪";
    musicButton.classList.remove("music-active");
}


// MUSIC BUTTON

const musicButton = document.getElementById("musicBtn");

musicButton.addEventListener("click", () => {
    if (musicPlaying) {
        stopMusic();
    } else {
        startMusic();
    }
});


// =====================================
// AUTO PLAY MUSIC
// =====================================

// TRY TO START MUSIC WHEN THE PAGE OPENS

window.addEventListener("load", () => {
    startMusic();
});


// RETRY AFTER FIRST USER INTERACTION

function enableMusicAfterInteraction() {
    if (!musicPlaying) {
        startMusic();
    }

    document.removeEventListener("click", enableMusicAfterInteraction);
    document.removeEventListener("keydown", enableMusicAfterInteraction);
    document.removeEventListener("touchstart", enableMusicAfterInteraction);
}

document.addEventListener("click", enableMusicAfterInteraction);
document.addEventListener("keydown", enableMusicAfterInteraction);
document.addEventListener("touchstart", enableMusicAfterInteraction);
