import { requestHypixelAPI } from "./RequestHypixelAPI.js";
import { writeToDatabase } from "./WriteToDatabase.js";
import { detailedLog } from "../../Other/JS/DetailedLog.js";

export async function playerProfilesFetcher(playerUUID, profileUUID) {
    detailedLog("Searching for skyblock profiles, for the player with UUID: " + playerUUID);

    const pulledData = await requestHypixelAPI("skyblock/profile", {
        playerUUID: playerUUID, profileUUID: profileUUID
    });

    const extractedData = {
        "coinsInBank": 100000000 // Placeholder
    };

    writeToDatabase("profileData", profileUUID, extractedData);

    return pulledData.status;
};