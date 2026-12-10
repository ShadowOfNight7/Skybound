import { detailedLog } from "../../Other/JS/DetailedLog.js";
import "dotenv/config";
const APIKey = process.env.APIKey;

export async function RequestHypixelAPI(endpoint, { playerUUID, profileUUID } = {}) {
    detailedLog("Requesting info from hypixel API, endpoint: " + endpoint);

    let requestLink = `https://api.hypixel.net/v2/${endpoint}`;

    if (playerUUID != undefined) {
        requestLink += `?uuid=${playerUUID}`;
    };
    const response = await fetch(requestLink
        , {
            method: "GET",
            headers: {
                "API-Key": APIKey
            }
        }
    );

    if (!response.ok) {
        throw new Error(
            `Encountered a HTTP error when attempting to pull from Hypixel API. Status: ${response.status}, full response: ${await response.text()}`
        );
    };

    return await response.json();
}
