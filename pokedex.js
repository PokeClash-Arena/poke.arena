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

    dexMessage.innerHTML =
        `<strong>${starter.name}</strong> has been registered in your Pokédex!`;

    backToStartersBtn.addEventListener("click", function () {
        window.location.href = "starters.html";
    });

    startJourneyBtn.addEventListener("click", function () {
        alert(`Ready to enter the ${selectedRegion} Arena with ${starter.name}!`);
    });
});
