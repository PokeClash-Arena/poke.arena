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
            masterGain.gain.value = 0.3; // Clear background volume
            masterGain.connect(audioCtx.destination);
        }
        if (audioCtx.state === "suspended") {
            audioCtx.resume().catch(function () {});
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

        // Only advance audio when context is actually running
        if (audioCtx.state !== "running") {
            loopTimer = setTimeout(tick, 500);
            return;
        }

        const now = audioCtx.currentTime;
        const chord = chords[Math.floor(step / 2) % chords.length];

        if (step % 2 === 0) {
            chord.forEach(function (freq) {
                playNote(freq, now, 2.2, "sine", 0.25);
            });
        }

        const melodyFreq = melody[step % melody.length];
        playNote(melodyFreq, now, 0.45, "triangle", 0.14);

        step++;
        loopTimer = setTimeout(tick, 1100);
    }

    function startMusic() {
        if (!isEnabled()) return;
        const ctx = ensureContext();
        if (!ctx) return;

        if (!isPlaying) {
            isPlaying = true;
            tick();
        }
        updateButton();
    }

    function stopMusic() {
        isPlaying = false;
        if (loopTimer) {
            clearTimeout(loopTimer);
            loopTimer = null;
        }
        if (audioCtx && audioCtx.state === "running") {
            audioCtx.suspend().catch(function () {});
        }
        updateButton();
    }

    function playClickChime() {
        if (!isEnabled()) return;
        const ctx = ensureContext();
        if (!ctx || ctx.state !== "running") return;
        playNote(880, ctx.currentTime, 0.12, "sine", 0.12);
    }

    let toggleBtn = null;

    function updateButton() {
        if (!toggleBtn) return;
        if (isEnabled()) {
            toggleBtn.textContent = "🎵 BGM ON";
            toggleBtn.classList.remove("muted");
        } else {
            toggleBtn.textContent = "🔇 NO BGM";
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

    function unlockAudio() {
        if (!isEnabled()) return;
        startMusic();
        if (audioCtx && audioCtx.state === "running") {
            document.removeEventListener("pointerdown", unlockAudio);
            document.removeEventListener("keydown", unlockAudio);
        }
    }

    document.addEventListener("DOMContentLoaded", function () {
        mountToggle();

        // Try playing immediately on page load
        if (isEnabled()) {
            startMusic();
        }

        // If browser blocked autoplay, unlock on the very first click, tap, or keypress anywhere
        document.addEventListener("pointerdown", unlockAudio);
        document.addEventListener("keydown", unlockAudio);

        // Soft chime when clicking buttons or cards
        document.addEventListener("click", function (e) {
            if (e.target.closest("button, .region-card, .starter-card")) {
                playClickChime();
            }
        });
    });
})();
