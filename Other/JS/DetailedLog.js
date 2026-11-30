import path from "node:path";
import { fileURLToPath } from 'node:url';


export function detailedLog(message) {
    const now = new Date();

    const pad = (n, digits = 2) => String(n).padStart(digits, "0");
    console.log(`[${path.join(...fileURLToPath(import.meta.url)
        .split(path.sep).slice(2))} | ${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${String(now.getFullYear()).slice(-2)}${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}:${pad(now.getMilliseconds(), 4)}] ${message}`)
};
