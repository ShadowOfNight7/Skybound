import express from "express";
import path from "path";
import dotenv from 'dotenv';

import { fileURLToPath } from "url";
import { ProfileFetcher } from "./PlayerProfilesFetcher.js";
import { detailedLog } from "../../Other/JS/DetailedLog.js";
import { usernameToUUID } from "./UsernameToUUID.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
const app = express();

const APIKey = process.env.APIKey;
const rootPath = path.resolve(__dirname, "../../")
app.use(express.static(path.join(rootPath, "Public")));

app.get("/", (req, res) => {
    detailedLog("Loaded homepage.");

    res.sendFile(
        path.join(rootPath, "Public", "HTML", "Home.html")
    );
});

app.get("/api/player-profiles", async (req, res) => {
    detailedLog("User searched for player: " + await req.query.playerUUID);
    res.send(await ProfileFetcher(req.query.playerUUID))
});

app.get("/api/username-to-uuid", async (req, res) => {
    detailedLog("Pulling UUID for username: " + await req.query.username);
    res.send(await usernameToUUID(req.query.username))
});

app.listen(5000, () => {
    console.log(
        "Server is running on Port 5000, visit http://localhost:5000/ or http://127.0.0.1:5000 to access your website"
    );
});



// const express = require("express");
// const path = require("path");
// const app = express();
// app.use(express.static(path.join(__dirname, "Public")));

// const { detailedLog } = require("../../Other/JS/DetailedLog.js");

// app.get("/", function (req, res) {
//     detailedLog( "Loaded homepage.")
//     res.sendFile(path.join(__dirname, "../../Public/HTML/Home.html"));
// });

// app.listen(5000, () => {
//     console.log(
//         "Server is running on Port 5000, visit http://localhost:5000/ or http://127.0.0.1:5000 to access your website"
//     );
// }
// );