document.addEventListener("DOMContentLoaded", function () {
    const selectedRegion = localStorage.getItem("selectedRegion");
    const savedStarter = localStorage.getItem("selectedStarter");

    if (!selectedRegion || !savedStarter) {
        window.location.href = "index.html";
        return;
    }

    const starter = JSON.parse(savedStarter);

    const dexNumber = document.getElementById("dexNumber");
    const dexRegion = document.getElementById("dexRegion");
    const dexImage = document.getElementById("dexImage");
    const dexName = document.getElementById("dexName");
    const dexType = document.getElementById("dexType");
    const dexMessage = document.getElementById("dexMessage");
    const speakBtn = document.getElementById("speakBtn");
    const backToStartersBtn = document.getElementById("backToStartersBtn");
    const startJourneyBtn = document.getElementById("startJourneyBtn");

    dexNumber.textContent = "#" + String(starter.id).padStart(3, "0");
    dexRegion.textContent = selectedRegion + " Region";
    dexName.textContent = starter.name;
    dexType.textContent = "Type: " + starter.type;

    dexImage.src =
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${starter.id}.png`;
    dexImage.alt = starter.name;
    dexImage.onerror = function () {
        dexImage.onerror = null;
        dexImage.src =
            `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${starter.id}.png`;
    };

    const spokenText = `${starter.name} has been registered in your Pokédex!`;
    dexMessage.innerHTML =
        `<strong>${starter.name}</strong> has been registered in your Pokédex!`;

    let voices = [];
    let activeUtterance = null;
    let hasAutoSpoken = false;

    function loadVoices() {
        if (!("speechSynthesis" in window)) {
            return;
        }

        voices = window.speechSynthesis.getVoices();

        if (voices.length && !hasAutoSpoken) {
            hasAutoSpoken = true;
            speakPokedexEntry(spokenText, false);
        }
    }

    loadVoices();
    if ("speechSynthesis" in window) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    function speakPokedexEntry(text, isUserClick) {
        if (!("speechSynthesis" in window)) {
            speakBtn.textContent = "🔇 VOICE NOT SUPPORTED";
            return;
        }

        if (window.speechSynthesis.speaking) {
            window.speechSynthesis.cancel();
        }

        const utterance = new SpeechSynthesisUtterance(text);
        activeUtterance = utterance;

        const preferredVoice = voices.find(v => v.lang.toLowerCase().startsWith("en"));
        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }

        utterance.lang = "en-US";
        utterance.rate = 1.0;
        utterance.pitch = 1.05;

        utterance.onstart = function () {
            speakBtn.textContent = "🔊 SPEAKING...";
        };

        utterance.onend = function () {
            speakBtn.textContent = "🔊 PLAY VOICE";
            activeUtterance = null;
        };

        utterance.onerror = function (event) {
            activeUtterance = null;
            if (event.error === "not-allowed" && !isUserClick) {
                speakBtn.textContent = "🔊 TAP TO HEAR VOICE";
            } else if (event.error !== "interrupted") {
                speakBtn.textContent = "🔊 PLAY VOICE";
                console.warn("Speech error:", event.error);
            }
        };

        setTimeout(function () {
            window.speechSynthesis.resume();
            window.speechSynthesis.speak(utterance);
        }, 60);
    }

    if (voices.length && !hasAutoSpoken) {
        hasAutoSpoken = true;
        speakPokedexEntry(spokenText, false);
    }

    speakBtn.addEventListener("click", function () {
        hasAutoSpoken = true;
        speakPokedexEntry(spokenText, true);
    });

    // Always allowed while still on Pokédex
    backToStartersBtn.addEventListener("click", function () {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
        window.location.href = "starters.html";
    });

    // Locks partner on entry to Avatar selection
    startJourneyBtn.addEventListener("click", function () {
        const confirmed = confirm(
            `Lock in ${starter.name} as your partner? You won't be able to change your starter after this.`
        );
        if (!confirmed) {
            return;
        }

        localStorage.setItem("partnerLocked", "true");
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
        window.location.href = "avatar.html";
    });
});
