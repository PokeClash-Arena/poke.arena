document.addEventListener("DOMContentLoaded", function () {
    const selectedRegion = localStorage.getItem("selectedRegion");
    const savedStarter = localStorage.getItem("selectedStarter");

    // Soft guard: only redirect if user skipped straight here with zero prior data
    // (if testing avatar.html directly in a fresh tab, it still lets you preview)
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

    const savedName = localStorage.getItem("trainerName");
    if (savedName) {
        trainerNameInput.value = savedName;
    }

    const savedAvatarRaw = localStorage.getItem("selectedAvatar");
    let savedAvatarId = null;
    if (savedAvatarRaw) {
        try {
            savedAvatarId = JSON.parse(savedAvatarRaw)?.id || null;
        } catch (err) {
            savedAvatarId = null;
        }
    }

    function updateContinueState() {
        const hasName = trainerNameInput.value.trim().length > 0;
        continueToArenaBtn.disabled = !(selectedAvatar && hasName);
    }

    function selectAvatarCard(avatar, card) {
        document.querySelectorAll(".avatar-card").forEach(function (item) {
            item.classList.remove("selected");
        });

        card.classList.add("selected");
        selectedAvatar = avatar;
        selectedAvatarText.textContent = "Selected Avatar: " + avatar.name;
        updateContinueState();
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
                img.onerror = function () {
                    img.remove();
                    iconWrap.textContent = avatar.emoji;
                };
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
                selectAvatarCard(avatar, card);
            });

            if (savedAvatarId && savedAvatarId === avatar.id) {
                selectAvatarCard(avatar, card);
            }

            avatarGrid.appendChild(card);
        });
    }

    trainerNameInput.addEventListener("input", updateContinueState);

    backToPokedexBtn.addEventListener("click", function () {
        if (!selectedRegion || !savedStarter) {
            window.location.href = "index.html";
            return;
        }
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
