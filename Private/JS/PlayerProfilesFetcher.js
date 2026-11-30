import { RequestHypixelAPI } from "./RequestHypixelAPI.js";
import { detailedLog } from "../../Other/JS/DetailedLog.js";

export async function ProfileFetcher(playerUUID) {
    detailedLog("Searching for player profiles")
    pulledData = JSON.parse(RequestHypixelAPI("skyblock/profiles", { playerUUID: playerUUID }))
    profileUUIDs = {};
    for (let i = 0; i < pulledData.profiles.length; i++) { profileUUIDs[pulledData.profiles[i].cute_name] = profileUUIDs[pulledData.profiles[i].profile_id] };
    return profileUUIDs;
};