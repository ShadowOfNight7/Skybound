import express from "express";
import path from "path";
import dotenv from 'dotenv';

import { fileURLToPath } from "url";
import { usernameToUUID } from "./UsernameToUUID.js";
import { playerProfilesFetcher } from "./PlayerProfilesFetcher.js";
import { detailedLog } from "../../Other/JS/DetailedLog.js";
import { writeToDatabase } from "./WriteToDatabase.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootPath = path.resolve(__dirname, "../../");

dotenv.config();

app.use(express.static(path.join(rootPath, "Public")));

app.get("/", (req, res) => {
    detailedLog("Loaded homepage.");

    res.sendFile(path.join(rootPath, "Public", "HTML", "Home.html"));
});

app.get("/api/pull-player-profile", async (req, res) => {
    const playerUUID = req.query.playerUUID;

    detailedLog(`User searched for profiles from Hypixel player with UUID: ${playerUUID}`);

    res.send(await playerProfilesFetcher(playerUUID));
});

app.get("/api/username-to-uuid", async (req, res) => {
    const username = req.query.username;

    detailedLog(`Pulling UUID for Minecraft username: ${username}, also added player to respective UUID in playerData database`);

    const playerUUID = await usernameToUUID(username);

    writeToDatabase("playerData", playerUUID, { "playerName": username });

    res.send(playerUUID);
});

app.listen(5000, () => {
    console.log(
        "Server is running on Port 5000, visit http://localhost:5000/ or http://127.0.0.1:5000 to access the website"
    );
});