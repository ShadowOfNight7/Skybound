import { detailedLog } from "../../Other/JS/DetailedLog.js";
export async function usernameToUUID(username) {
    const response = await fetch(
        `https://api.mojang.com/users/profiles/minecraft/${encodeURIComponent(username)}`
    );

    if (!response.ok) {
        throw new Error("Minecraft username not found");
    };

    const data = await response.json();

    const uuid = data.id.replace(
        /^(.{8})(.{4})(.{4})(.{4})(.{12})$/,
        "$1-$2-$3-$4-$5"
    );

    detailedLog("Retrieved UUID for " + username + ": " + uuid);

    return uuid;
}