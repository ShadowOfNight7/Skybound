import { RequestHypixelAPI } from "./RequestHypixelAPI.js";
import { detailedLog } from "../../Other/JS/DetailedLog.js";

export async function ProfileFetcher(playerUUID) {
    detailedLog("Searching for player profiles");

    const pulledData = await RequestHypixelAPI("skyblock/profiles", {
        playerUUID: playerUUID
    });

    const profileUUIDs = {};

    for (let i = 0; i < pulledData.profiles.length; i++) {
        profileUUIDs[pulledData.profiles[i].cute_name] = pulledData.profiles[i].profile_id;
    };

    return profileUUIDs;
};