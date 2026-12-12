import { requestHypixelAPI } from "./RequestHypixelAPI.js";
import { writeToDatabase } from "./WriteToDatabase.js";
import { detailedLog } from "../../Other/JS/DetailedLog.js";

export async function playerProfilesFetcher(playerUUID) {
    detailedLog("Searching for skyblock profiles, for the player with UUID: " + playerUUID);

    const pulledData = await requestHypixelAPI("skyblock/profiles", {
        playerUUID: playerUUID
    });

    const profileUUIDs = {};

    for (let i = 0; i < pulledData.profiles.length; i++) {
        profileUUIDs[pulledData.profiles[i].cute_name] = pulledData.profiles[i].profile_id;
    };

    const profileUUIDValues = Object.values(profileUUIDs);

    let extractedData = {
        "profileOneUUID": undefined,
        "profileTwoUUID": undefined,
        "profileThreeUUID": undefined,
        "profileFourUUID": undefined,
        "profileFiveUUID": undefined,
        "profileSixUUID": undefined,
    };

    Object.keys(extractedData).forEach((key, i) => {
        if (i < profileUUIDValues.length) {
            extractedData[key] = profileUUIDValues[i];
        } else {
            delete extractedData[key];
        }
    });

    writeToDatabase("playerData", playerUUID, extractedData);

    return profileUUIDs;
};