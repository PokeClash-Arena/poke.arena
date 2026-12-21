document.addEventListener("DOMContentLoaded", function () {
    const selectedRegion = localStorage.getItem("selectedRegion");
    if (!selectedRegion) {
        window.location.href = "index.html";
        return;
    }

    const startersByRegion = {
        Kanto: [
            { id: 1, name: "Bulbasaur", type: "Grass / Poison" },
            { id: 4, name: "Charmander", type: "Fire" },
            { id: 7, name: "Squirtle", type: "Water" }
        ],
        Johto: [
            { id: 152, name: "Chikorita", type: "Grass" },
            { id: 155, name: "Cyndaquil", type: "Fire" },
            { id: 158, name: "Totodile", type: "Water" }
        ],
        Hoenn: [
            { id: 252, name: "Treecko", type: "Grass" },
            { id: 255, name: "Torchic", type: "Fire" },
            { id: 258, name: "Mudkip", type: "Water" }
        ],
        Sinnoh: [
            { id: 387, name: "Turtwig", type: "Grass" },
            { id: 390, name: "Chimchar", type: "Fire" },
            { id: 393, name: "Piplup", type: "Water" }
        ],
        Unova: [
            { id: 495, name: "Snivy", type: "Grass" },
            { id: 498, name: "Tepig", type: "Fire" },
            { id: 501, name: "Oshawott", type: "Water" }
        ],
        Kalos: [
            { id: 650, name: "Chespin", type: "Grass" },
            { id: 653, name: "Fennekin", type: "Fire" },
            { id: 656, name: "Froakie", type: "Water" }
        ],
        Alola: [
            { id: 722, name: "Rowlet", type: "Grass / Flying" },
            { id: 725, name: "Litten", type: "Fire" },
            { id: 728, name: "Popplio", type: "Water" }
        ],
        Galar: [
            { id: 810, name: "Grookey", type: "Grass" },
            { id: 813, name: "Scorbunny", type: "Fire" },
            { id: 816, name: "Sobble", type: "Water" }
        ]
    };

    const regionTitle = document.getElementById("regionTitle");
    const starterGrid = document.getElementById("starterGrid");
    const selectedStarterText = document.getElementById("selectedStarterText");
    const backBtn = document.getElementById("backBtn");
    const confirmStarterBtn =
        document.getElementById("confirmStarterBtn") ||
        document.getElementById("continueBtn");

    if (!starterGrid) {
        console.error("Missing #starterGrid in starters.html");
        return;
    }

    if (!confirmStarterBtn) {
        console.error("Missing #confirmStarterBtn or #continueBtn in starters.html");
        return;
    }

    const regionStarters = startersByRegion[selectedRegion] || startersByRegion.Kanto;
    let selectedStarter = null;

    if (regionTitle) {
        regionTitle.textContent = selectedRegion + " Region — Choose Your Starter";
    }

    confirmStarterBtn.disabled = true;
    starterGrid.innerHTML = "";

    regionStarters.forEach(function (starter) {
        const card = document.createElement("div");
        card.className = "starter-card";

        const check = document.createElement("span");
        check.className = "starter-check";
        check.textContent = "✓";

        const img = document.createElement("img");
        img.src =
            "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/" +
            starter.id +
            ".png";
        img.alt = starter.name;
        img.onerror = function () {
            img.onerror = null;
            img.src =
                "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/" +
                starter.id +
                ".png";
        };

        const name = document.createElement("h3");
        name.textContent = starter.name;

        const type = document.createElement("p");
        type.textContent = starter.type;

        card.appendChild(check);
        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(type);

        card.addEventListener("click", function () {
            document.querySelectorAll(".starter-card").forEach(function (item) {
                item.classList.remove("selected");
            });

            card.classList.add("selected");
            selectedStarter = starter;

            if (selectedStarterText) {
                selectedStarterText.textContent = "Selected Starter: " + starter.name;
            }
            confirmStarterBtn.disabled = false;
        });

        starterGrid.appendChild(card);
    });

    if (backBtn) {
        backBtn.addEventListener("click", function () {
            window.location.href = "index.html";
        });
    }

    confirmStarterBtn.addEventListener("click", function () {
        if (!selectedStarter) {
            return;
        }
        localStorage.setItem("selectedStarter", JSON.stringify(selectedStarter));
        window.location.href = "pokedex.html";
    });
});
