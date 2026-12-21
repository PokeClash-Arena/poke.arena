document.addEventListener("DOMContentLoaded", function () {
    const selectedRegion = localStorage.getItem("selectedRegion");
    const savedStarter = localStorage.getItem("selectedStarter");

    if (!selectedRegion || !savedStarter) {
        window.location.href = "index.html";
        return;
    }

    // You can swap `emoji` for real portrait URLs using `image` later
    const avatars = [
        {
            id: "ace_blaze",
            name: "Ace Blaze",
            role: "Aggressive Battler",
            emoji: "🔥"
        },
        {
            id: "aqua_tactician",
            name: "Aqua Tactician",
            role: "Calm Strategist",
            emoji: "💧"
        },
        {
            id: "leaf_ranger",
            name: "Leaf Ranger",
            role: "Balanced Explorer",
            emoji: "🌿"
        },
        {
            id: "volt_striker",
            name: "Volt Striker",
            role: "Speed Specialist",
            emoji: "⚡"
        },
        {
            id: "shadow_mystic",
            name: "Shadow Mystic",
            role: "Mind-Game Expert",
            emoji: "🌙"
        },
        {
            id: "aurora_champ",
            name: "Aurora Champ",
            role: "Rising Legend",
            emoji: "🌟"
        }
    ];

    const avatarGrid = document.getElementById("avatarGrid");
    const trainerNameInput = document.getElementById("trainerNameInput");
    const selectedAvatarText = document.getElementById("selectedAvatarText");
    const backToPokedexBtn = document.getElementById("backToPokedexBtn");
    const continueToArenaBtn = document.getElementById("continueToArenaBtn");

    let selectedAvatar = null;

    // Pre-fill previously saved trainer name if coming back
    const savedName = localStorage.getItem("trainerName");
    if (savedName) {
        trainerNameInput.value = savedName;
    }

    function updateContinueState() {
        const hasName = trainerNameInput.value.trim().length > 0;
        continueToArenaBtn.disabled = !(selectedAvatar && hasName);
    }

    function renderAvatars() {
        avatarGrid.innerHTML = "";

        avatars.forEach(function (avatar) {
            const card = document.createElement("div");
            card.className = "avatar-card";

            const check = document.createElement("span");
            check.className = "avatar-check";
            check.textContent = "✓";

            const iconWrap = document.createElement("div");
            iconWrap.className = "avatar-icon-wrap";

            if (avatar.image) {
                const img = document.createElement("img");
                img.src = avatar.image;
                img.alt = avatar.name;
                iconWrap.appendChild(img);
            } else {
                iconWrap.textContent = avatar.emoji;
            }

            const name = document.createElement("h3");
            name.textContent = avatar.name;

            const role = document.createElement("p");
            role.textContent = avatar.role;

            card.appendChild(check);
            card.appendChild(iconWrap);
            card.appendChild(name);
            card.appendChild(role);

            card.addEventListener("click", function () {
                document.querySelectorAll(".avatar-card").forEach(function (item) {
                    item.classList.remove("selected");
                });

                card.classList.add("selected");
                selectedAvatar = avatar;
                selectedAvatarText.textContent = "Selected Avatar: " + avatar.name;
                updateContinueState();
            });

            avatarGrid.appendChild(card);
        });
    }

    trainerNameInput.addEventListener("input", updateContinueState);

    backToPokedexBtn.addEventListener("click", function () {
        window.location.href = "pokedex.html";
    });

    continueToArenaBtn.addEventListener("click", function () {
        const trainerName = trainerNameInput.value.trim();
        if (!selectedAvatar || !trainerName) {
            return;
        }

        localStorage.setItem("trainerName", trainerName);
        localStorage.setItem("selectedAvatar", JSON.stringify(selectedAvatar));

        alert(`Welcome, ${trainerName}! Avatar set to ${selectedAvatar.name}.`);
        // Next step: window.location.href = "team.html";
    });

    renderAvatars();
    updateContinueState();
});
