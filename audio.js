(function () {
    const STORAGE_KEY = "pokeclash_music_enabled";
    let audioCtx = null;
    let masterGain = null;
    let isPlaying = false;
    let loopTimer = null;

    // Default to ON unless the user explicitly muted it
    function isEnabled() {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved === null ? true : saved === "true";
    }

    function setEnabled(value) {
        localStorage.setItem(STORAGE_KEY, String(value));
    }

    function ensureContext() {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return null;
            audioCtx = new AudioContext();
            masterGain = audioCtx.createGain();
            masterGain.gain.value = 0.08; // Soft background volume
            masterGain.connect(audioCtx.destination);
        }
        if (audioCtx.state === "suspended") {
            audioCtx.resume();
        }
        return audioCtx;
    }

    // Soft ambient chord progression (C major -> Am -> F -> G)
    const chords = [
        [261.63, 329.63, 392.00], // C4, E4, G4
        [220.00, 261.63, 329.63], // A3, C4, E4
        [174.61, 220.00, 261.63], // F3, A3, C4
        [196.00, 246.94, 293.66]  // G3, B3, D4
    ];

    const melody = [523.25, 659.25, 587.33, 493.88, 523.25, 392.00, 440.00, 493.88];
    let step = 0;

    function playNote(freq, startTime, duration, type, volume) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

        osc.connect(gain);
        gain.connect(masterGain);

        osc.start(startTime);
        osc.stop(startTime + duration + 0.05);
    }

    function tick() {
        if (!isPlaying || !audioCtx) return;

        const now = audioCtx.currentTime;
        const chord = chords[Math.floor(step / 2) % chords.length];

        // Warm ambient pad chord every 2 steps
        if (step % 2 === 0) {
            chord.forEach(freq => {
                playNote(freq, now, 2.2, "sine", 0.25);
            });
        }

        // Light twinkling arpeggio note
        const melodyFreq = melody[step % melody.length];
        playNote(melodyFreq, now, 0.45, "triangle", 0.14);

        step++;
        loopTimer = setTimeout(tick, 1100);
    }

    function startMusic() {
        if (isPlaying || !isEnabled()) return;
        if (!ensureContext()) return;
        isPlaying = true;
        tick();
        updateButton();
    }

    function stopMusic() {
        isPlaying = false;
        if (loopTimer) {
            clearTimeout(loopTimer);
            loopTimer = null;
        }
        updateButton();
    }

    function playClickChime() {
        if (!isEnabled()) return;
        if (!ensureContext()) return;
        const now = audioCtx.currentTime;
        playNote(880, now, 0.12, "sine", 0.12);
    }

    // Floating mute/unmute button in the navbar
    let toggleBtn = null;

    function updateButton() {
        if (!toggleBtn) return;
        if (isEnabled()) {
            toggleBtn.textContent = isPlaying ? "🎵 BGM ON" : "🎵 TAP FOR BGM";
            toggleBtn.classList.remove("muted");
        } else {
            toggleBtn.textContent = "🔇 BGM OFF";
            toggleBtn.classList.add("muted");
        }
    }

    function mountToggle() {
        const navbar = document.querySelector(".navbar");
        if (!navbar) return;

        toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "bgm-toggle-btn";
        toggleBtn.setAttribute("aria-label", "Toggle background music");

        toggleBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            if (isEnabled()) {
                setEnabled(false);
                stopMusic();
            } else {
                setEnabled(true);
                startMusic();
                playClickChime();
            }
        });

        navbar.appendChild(toggleBtn);
        updateButton();
    }

    document.addEventListener("DOMContentLoaded", function () {
        mountToggle();

        // Try starting immediately, and unlock on first user interaction if blocked
        const unlock = function () {
            if (isEnabled() && !isPlaying) {
                startMusic();
            }
            document.removeEventListener("click", unlock);
            document.removeEventListener("touchstart", unlock);
        };

        document.addEventListener("click", unlock);
        document.addEventListener("touchstart", unlock);

        // Soft chime when clicking buttons or cards
        document.addEventListener("click", function (e) {
            if (e.target.closest("button, .region-card, .starter-card")) {
                playClickChime();
            }
        });
    });
})();
