// Utility function to set greeting based on local time
function updateGreeting() {
    const greetingElement = document.getElementById('greeting');
    const hour = new Date().getHours();
    
    if (hour < 12) {
        greetingElement.textContent = "Good morning";
    } else if (hour < 18) {
        greetingElement.textContent = "Good afternoon";
    } else {
        greetingElement.textContent = "Good evening";
    }
}

// Real Audio Playback Logic 
const audioPlayer = new Audio();
const mainPlayBtn = document.getElementById('main-play-btn');
const progressBar = document.getElementById('playback-progress');
const timeCurrentEl = document.querySelector('.time-current');
const timeTotalEl = document.querySelector('.time-total');

// Track UI Elements
const trackNameEl = document.querySelector('.track-name');
const trackArtistEl = document.querySelector('.track-artist');

let isPlaying = false;
let currentActiveButton = null;

// Format time from seconds to m:ss
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
}

function updateMainPlayBtn() {
    mainPlayBtn.textContent = isPlaying ? '⏸' : '▶';
    if (currentActiveButton) {
        currentActiveButton.textContent = isPlaying ? '⏸' : '▶';
    }
}

function togglePlay() {
    if (!audioPlayer.src) return; // Nothing loaded
    
    if (isPlaying) {
        audioPlayer.pause();
    } else {
        audioPlayer.play();
    }
}

// Handle playing a specific track
function playTrack(url, title, artist, buttonElement) {
    // If clicking the same track, just toggle it
    if (audioPlayer.src === url) {
        togglePlay();
        return;
    }

    // Reset previous button
    if (currentActiveButton) {
        currentActiveButton.textContent = '▶';
    }

    // Load new track
    audioPlayer.src = url;
    audioPlayer.play();
    
    // Update UI
    trackNameEl.textContent = title;
    trackArtistEl.textContent = artist;
    currentActiveButton = buttonElement;
}

// Audio Event Listeners
audioPlayer.addEventListener('play', () => {
    isPlaying = true;
    updateMainPlayBtn();
});

audioPlayer.addEventListener('pause', () => {
    isPlaying = false;
    updateMainPlayBtn();
});

audioPlayer.addEventListener('timeupdate', () => {
    const cur = audioPlayer.currentTime;
    const dur = audioPlayer.duration;
    timeCurrentEl.textContent = formatTime(cur);
    if (!isNaN(dur)) {
        timeTotalEl.textContent = formatTime(dur);
        const progressPercent = (cur / dur) * 100;
        progressBar.style.width = progressPercent + '%';
    }
});

audioPlayer.addEventListener('ended', () => {
    isPlaying = false;
    updateMainPlayBtn();
    progressBar.style.width = '0%';
    timeCurrentEl.textContent = '0:00';
});

// Init
document.addEventListener('DOMContentLoaded', () => {
    updateGreeting();
    
    mainPlayBtn.addEventListener('click', () => {
        // If clicking main play without a track, you could potentially load a default one here
        togglePlay();
    });
    
    // Quick Pick Play buttons overlay logic
    const playBtns = document.querySelectorAll('.play-btn, .play-btn-large');
    playBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const audioUrl = btn.getAttribute('data-audio');
            const title = btn.getAttribute('data-title');
            const artist = btn.getAttribute('data-artist');
            
            if (audioUrl) {
                playTrack(audioUrl, title, artist, btn);
            }
        });
    });
});
