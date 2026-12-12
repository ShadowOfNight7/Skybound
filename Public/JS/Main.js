let selectedPlayerUUID = undefined;

document.getElementById("playerNameSearch").addEventListener('submit', async function (event) {
    event.preventDefault();

    document.getElementById("PlayerProfilesSelection").length = 0;

    const username = document.getElementById("playerNameField").value;

    const UUIDResponse = await fetch(
        `/api/username-to-uuid?username=${encodeURIComponent(username)}`
    );

    const playerUUIDs = await UUIDResponse.text();

    const playerProfilesInfo = await fetch(
        `/api/pull-player-profile?playerUUID=${encodeURIComponent(playerUUIDs)}`
    );

    const processedPlayerProfilesInfo = await playerProfilesInfo.json();

    for (const [profileName, profileUUID] of Object.entries(processedPlayerProfilesInfo)) {
        const option = document.createElement("option");

        option.value = profileUUID;

        option.textContent = profileName;

        document.getElementById("PlayerProfilesSelection").appendChild(option);
    };

    selectedPlayerUUID = Object.values(processedPlayerProfilesInfo)[0];
});

document.getElementById("PlayerProfilesSelection").addEventListener("change", function () {
    selectedPlayerUUID = document.getElementById("playerProfilesSelection").value;
});