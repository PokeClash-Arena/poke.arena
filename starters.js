
document.addEventListener("DOMContentLoaded", function () {

    const starterPokemon = {
        Kanto: [
            { name: "Bulbasaur", id: 1, type: "Grass / Poison" },
            { name: "Charmander", id: 4, type: "Fire" },
            { name: "Squirtle", id: 7, type: "Water" }
        ],
        Johto: [
            { name: "Chikorita", id: 152, type: "Grass" },
            { name: "Cyndaquil", id: 155, type: "Fire" },
            { name: "Totodile", id: 158, type: "Water" }
        ],
        Hoenn: [
            { name: "Treecko", id: 252, type: "Grass" },
            { name: "Torchic", id: 255, type: "Fire" },
            { name: "Mudkip", id: 258, type: "Water" }
        ],
        Sinnoh: [
            { name: "Turtwig", id: 387, type: "Grass" },
            { name: "Chimchar", id: 390, type: "Fire" },
            { name: "Piplup", id: 393, type: "Water" }
        ],
        Unova: [
            { name: "Snivy", id: 495, type: "Grass" },
            { name: "Tepig", id: 498, type: "Fire" },
            { name: "Oshawott", id: 501, type: "Water" }
        ],
        Kalos: [
            { name: "Chespin", id: 650, type: "Grass" },
            { name: "Fennekin", id: 653, type: "Fire" },
            { name: "Froakie", id: 656, type: "Water" }
        ],
        Alola: [
            { name: "Rowlet", id: 722, type: "Grass / Flying" },
            { name: "Litten", id: 725, type: "Fire" },
            { name: "Popplio", id: 728, type: "Water" }
        ],
        Galar: [
            { name: "Grookey", id: 810, type: "Grass" },
            { name: "Scorbunny", id: 813, type: "Fire" },
            { name: "Sobble", id: 816, type: "Water" }
        ]
    };

    const region = localStorage.getItem("selectedRegion");

    const starterGrid = document.getElementById("starterGrid");
    const regionHeading = document.getElementById("regionHeading");
    const regionSubtitle = document.getElementById("regionSubtitle");
    const selectedStarterText =
        document.getElementById("selectedStarterText");

    const continueBtn = document.getElementById("continueBtn");
    const backBtn = document.getElementById("backBtn");

    let selectedStarter = null;

    // Check required HTML elements
    if (
        !starterGrid ||
        !regionHeading ||
        !regionSubtitle ||
        !selectedStarterText ||
        !continueBtn ||
        !backBtn
    ) {
        console.error("Required HTML elements are missing.");
        return;
    }

    // Back button
    backBtn.addEventListener("click", function () {
        window.location.href = "./index.html";
    });

    // Check region
    if (!region || !starterPokemon[region]) {
        regionHeading.textContent = "No Region Selected";
        regionSubtitle.textContent =
            "Please go back and select a region first.";

        starterGrid.textContent = "No starter Pokemon available.";
        continueBtn.disabled = true;
        return;
    }

    regionHeading.textContent = region + " Region";
    regionSubtitle.textContent =
        "Choose your starter Pokemon from " + region + "!";

    starterGrid.innerHTML = "";

    // Create starter cards
    starterPokemon[region].forEach(function (pokemon) {

        const card = document.createElement("div");
        card.className = "starter-card";

        // Create interactive 3D model
        const model = document.createElement("model-viewer");

        model.setAttribute(
            "src",
            "https://raw.githubusercontent.com/Pokemon-3D-api/assets/main/models/opt/regular/" +
            pokemon.id + ".glb"
        );

        model.setAttribute("alt", pokemon.name + " 3D model");
        model.setAttribute("camera-controls", "");
        model.setAttribute("auto-rotate", "");
        model.setAttribute("shadow-intensity", "1");
        model.setAttribute("exposure", "1");
        model.setAttribute("loading", "lazy");
        model.setAttribute("interaction-prompt", "auto");

        // Show message if model cannot load
        model.addEventListener("error", function () {
            model.replaceWith(
                Object.assign(document.createElement("p"), {
                    textContent: "3D model unavailable"
                })
            );
        });

        // Pokemon name
        const name = document.createElement("h3");
        name.textContent = pokemon.name;

        // Pokemon type
        const type = document.createElement("p");
        type.textContent = "Type: " + pokemon.type;

        card.appendChild(model);
        card.appendChild(name);
        card.appendChild(type);

        // Select Pokemon
        card.addEventListener("click", function () {

            document.querySelectorAll(".starter-card").forEach(
                function (item) {
                    item.classList.remove("selected");
                }
            );

            card.classList.add("selected");

            selectedStarter = pokemon;

            selectedStarterText.textContent =
                "Your Starter: " + pokemon.name;

            continueBtn.disabled = false;
        });

        starterGrid.appendChild(card);
    });

    // Continue button
    continueBtn.addEventListener("click", function () {

        if (!selectedStarter) {
            return;
        }

        localStorage.setItem(
            "selectedStarter",
            JSON.stringify(selectedStarter)
        );

        alert(
            "Congratulations! You selected " +
            selectedStarter.name + " from " + region + "!"
        );
    });

});
