document.getElementById('playerNameSearch').addEventListener('submit', async function (event) {
    event.preventDefault();
    const response = await fetch(`/api/player-profiles?playerUUID=${encodeURIComponent(document.getElementById("playerNameField").value)}`);
    const data = await response.json();
    document.getElementById("playerNameSearchOutput").innerText = JSON.stringify(data);
});