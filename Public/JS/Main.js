
document.getElementById("playerNameSearch").addEventListener('submit', async function (event) {
    event.preventDefault();

    let selectedPlayerUUID = undefined;

    const username = document.getElementById("playerNameField").value;

    const UUIDResponse = await fetch(
        `/api/username-to-uuid?username=${encodeURIComponent(username)}`
    );

    const playerUUIDs = await UUIDResponse.text();

    const playerProfilesInfo = await fetch(
        `/api/player-profiles?playerUUID=${encodeURIComponent(playerUUIDs)}`
    );

    const processedPlayerProfilesInfo = await playerProfilesInfo.json();
    document.getElementById("PlayerProfilesSelection").length = 0
    for (const [profileName, profileUUID] of Object.entries(processedPlayerProfilesInfo)) {
        const option = document.createElement("option");
        option.value = profileUUID;
        option.textContent = profileName;
        document.getElementById("PlayerProfilesSelection").appendChild(option);
    };

    selectedPlayerUUID = processedPlayerProfilesInfo[0][1];
});

document.getElementById("playerProfilesSelection").addEventListener("change", function () {
    selectedPlayerUUID = document.getElementById("playerProfilesSelection").value;
});