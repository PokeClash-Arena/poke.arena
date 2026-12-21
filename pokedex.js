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

    function pickSmoothVoice(voiceList) {
        if (!voiceList || !voiceList.length) {
            return null;
        }

        // Prefer smoother Natural / Neural / Google / Siri voices when present
        return (
            voiceList.find(v => /natural|neural|aria|jenny|sonia|samantha|google us english|google uk english female/i.test(v.name)) ||
            voiceList.find(v => v.lang.toLowerCase().startsWith("en-in")) ||
            voiceList.find(v => v.lang.toLowerCase().startsWith("en-us")) ||
            voiceList.find(v => v.lang.toLowerCase().startsWith("en")) ||
            voiceList[0]
        );
    }

    function loadVoices() {
        if (!("speechSynthesis" in window)) {
            return;
        }

        voices = window.speechSynthesis.getVoices();

        // If voices arrived asynchronously and initial load hadn't spoken yet, try once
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

        const chosenVoice = pickSmoothVoice(voices);
        if (chosenVoice) {
            utterance.voice = chosenVoice;
            utterance.lang = chosenVoice.lang || "en-US";
        } else {
            utterance.lang = "en-US";
        }

        utterance.rate = 0.92;
        utterance.pitch = 1.0;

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

    backToStartersBtn.addEventListener("click", function () {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
        window.location.href = "starters.html";
    });

    startJourneyBtn.addEventListener("click", function () {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
        alert(`Ready to enter the ${selectedRegion} Arena with ${starter.name}!`);
    });
});
