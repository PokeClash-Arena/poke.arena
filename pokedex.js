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

    function speakPokedexEntry(text) {
        if (!("speechSynthesis" in window)) {
            return;
        }

        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "en-US";
        utterance.rate = 1.0;
        utterance.pitch = 1.05;

        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(v => v.lang.startsWith("en"));
        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }

        window.speechSynthesis.speak(utterance);
    }

    // Speak automatically when the page opens
    speakPokedexEntry(spokenText);

    // Replay button in case the browser blocks autoplay
    speakBtn.addEventListener("click", function () {
        speakPokedexEntry(spokenText);
    });

    backToStartersBtn.addEventListener("click", function () {
        window.speechSynthesis.cancel();
        window.location.href = "starters.html";
    });

    startJourneyBtn.addEventListener("click", function () {
        window.speechSynthesis.cancel();
        alert(`Ready to enter the ${selectedRegion} Arena with ${starter.name}!`);
    });
});
