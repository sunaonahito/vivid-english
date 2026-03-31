import wordData from './data.js';

// DOM Elements
const bgLayer = document.getElementById('bg-layer');
const engWordEl = document.getElementById('english-word');
const jpMeaningEl = document.getElementById('japanese-meaning');
const etymologyEl = document.getElementById('etymology-text');
const mnemonicEl = document.getElementById('mnemonic-text');
const counterEl = document.getElementById('counter');

const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const autoplayToggle = document.getElementById('autoplay-toggle');
const hideMeaningToggle = document.getElementById('hide-meaning-toggle');
const meaningOverlay = document.getElementById('meaning-overlay');
const detailsSection = document.getElementById('details-section');

const progressBar = document.getElementById('progress-bar');
const categorySelect = document.getElementById('category-select');

// State
let currentIndex = 0;
let isAutoplay = false;
let isMeaningHidden = false;
let autoplayTimer = null;
const AUTOPLAY_DURATION = 6000; // 6 seconds per word
let currentWords = wordData;

// TTS Pronunciation Overrides for phonetic accuracy
const ttsOverrides = {
  "'im": "eem",
  "'er": "er",
  "'em": "em",
  "ya": "yah",
  "'n'": "un",
  "'coz": "cuz",
  "'bout": "bout",
  "'t": "it",
  "'a": "uh",
  "d'": "duh"
};

function getSpeakText(wordText) {
  const extracted = wordText.includes('->') ? wordText.split('->')[1].trim() : wordText;
  return ttsOverrides[extracted] || extracted;
}

function getWordsByCategory(val) {
  if (val === 'all') return wordData;
  const start = parseInt(val) * 10;
  // If we have less than (start+10) elements, we slice up to the end
  return wordData.slice(start, start + 10);
}

// Initialization
function init() {
  hideMeaningToggle.checked = isMeaningHidden;
  autoplayToggle.checked = isAutoplay;
  
  if(!isMeaningHidden) {
    meaningOverlay.classList.remove('active-overlay');
  }

  loadWord(currentIndex);

  // Event Listeners
  playBtn.addEventListener('click', () => {
    speak(getSpeakText(currentWords[currentIndex].word));
  });
  prevBtn.addEventListener('click', () => navigate(-1));
  nextBtn.addEventListener('click', () => navigate(1));
  
  hideMeaningToggle.addEventListener('change', (e) => {
    isMeaningHidden = e.target.checked;
    updateMeaningVisibility();
  });

  categorySelect.addEventListener('change', (e) => {
    currentWords = getWordsByCategory(e.target.value);
    currentIndex = 0;
    
    // Auto-restart autoplay if it was on
    const wasAutoplay = isAutoplay;
    stopAutoplay();
    loadWord(currentIndex);
    if(wasAutoplay) startAutoplay();
  });

  // Tap overlay to temporarily reveal meaning
  meaningOverlay.addEventListener('click', () => {
    if (isMeaningHidden) {
      meaningOverlay.classList.remove('active-overlay');
    }
  });

  autoplayToggle.addEventListener('change', (e) => {
    isAutoplay = e.target.checked;
    if(isAutoplay) {
      startAutoplay();
    } else {
      stopAutoplay();
    }
  });
}

// Load Word Data into UI
function loadWord(index) {
  const data = currentWords[index];
  
  // Animation logic setup
  engWordEl.classList.add('fade-out');
  detailsSection.style.opacity = '0';
  
  setTimeout(() => {
    // Updata Data
    engWordEl.textContent = data.word;
    jpMeaningEl.textContent = data.meaning;
    etymologyEl.textContent = data.etymology;
    mnemonicEl.textContent = data.mnemonic;
    counterEl.textContent = `${index + 1} / ${currentWords.length}`;

    // Update Background
    const imgUrl = new Image();
    imgUrl.src = data.image;
    imgUrl.onload = () => {
      bgLayer.style.backgroundImage = `url('${data.image}')`;
    };

    // Reset visibility if hidden
    updateMeaningVisibility();

    // Fade In
    engWordEl.classList.remove('fade-out');
    engWordEl.classList.add('fade-in');
    detailsSection.style.opacity = '1';

    // Speak automatically
    speak(getSpeakText(data.word));

    // Reset progress bar
    resetProgressBar();
    if(isAutoplay) {
      startProgressBar();
    }
  }, 300); // Wait for fade out
}

// Text to Speech
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  
  window.speechSynthesis.cancel();

  const msg = new SpeechSynthesisUtterance();
  msg.text = text;
  msg.lang = 'en-US';
  msg.rate = 0.9;
  msg.pitch = 1.0;

  const voices = window.speechSynthesis.getVoices();
  const usVoice = voices.find(voice => voice.lang === 'en-US' && voice.name.includes('Google'));
  if (usVoice) msg.voice = usVoice;

  window.speechSynthesis.speak(msg);
}

window.speechSynthesis.onvoiceschanged = () => {};

// Navigation
function navigate(direction) {
  stopAutoplay();
  if (isAutoplay) {
    setTimeout(startAutoplay, 100); 
  }

  currentIndex += direction;
  
  if (currentIndex < 0) currentIndex = currentWords.length - 1;
  if (currentIndex >= currentWords.length) currentIndex = 0;
  
  loadWord(currentIndex);
}

// Meaning Visibility
function updateMeaningVisibility() {
  if (isMeaningHidden) {
    meaningOverlay.classList.add('active-overlay');
  } else {
    meaningOverlay.classList.remove('active-overlay');
  }
}

// Autoplay Logic
function startAutoplay() {
  if (autoplayTimer) clearInterval(autoplayTimer);
  startProgressBar();
  
  autoplayTimer = setInterval(() => {
    currentIndex++;
    if (currentIndex >= currentWords.length) currentIndex = 0;
    loadWord(currentIndex);
  }, AUTOPLAY_DURATION);
}

function stopAutoplay() {
  if (autoplayTimer) {
    clearInterval(autoplayTimer);
    autoplayTimer = null;
  }
  resetProgressBar();
}

// Progress Bar Animation
function startProgressBar() {
  progressBar.style.transition = 'none';
  progressBar.style.width = '0%';
  
  void progressBar.offsetWidth;
  
  progressBar.style.transition = `width ${AUTOPLAY_DURATION}ms linear`;
  progressBar.style.width = '100%';
}

function resetProgressBar() {
  progressBar.style.transition = 'none';
  progressBar.style.width = '0%';
}

// Run init
init();
