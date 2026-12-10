document.getElementById('playerNameSearch').addEventListener('submit', async function (event) {
    event.preventDefault();

    const username = document.getElementById("playerNameField").value;

    const UUIDResponse = await fetch(
        `/api/username-to-uuid?username=${encodeURIComponent(username)}`
    );

    const playerUUID = await UUIDResponse.text();

    const playerProfilesInfo = await fetch(
        `/api/player-profiles?playerUUID=${encodeURIComponent(playerUUID)}`
    );

    const playerProfilesInfoData = await playerProfilesInfo.json();

    document.getElementById("playerNameSearchOutput").innerText =
        JSON.stringify(playerProfilesInfoData);
});