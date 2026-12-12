import { detailedLog } from "../../Other/JS/DetailedLog.js";
import Database from 'better-sqlite3';

const db = new Database("Private/Database/Database.db");

export async function readFromDatabase(table, primaryKey, requestedData) {
    const relevantColumns = requestedData.join(", ");

    const placeholders = requestedData.map(() => "?").join(", ");

    const sqliteQuery = `
    SELECT ${placeholders}
    FROM ${table}
    WHERE ${primaryKey}`;

    const searchResult = db.prepare(sqliteQuery).get(relevantColumns);

    formattedSearchResult = Object.fromEntries(requestedData.map((col, _) => [col, searchResult[col]]));

    detailedLog(`In database table ${table}, ${primaryKey}'s info has been requested, data read: ${requestedData}`);

    return formattedSearchResult;
}