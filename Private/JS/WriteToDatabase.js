import { detailedLog } from "../../Other/JS/DetailedLog.js";
import Database from 'better-sqlite3';

const db = new Database("Private/Database/Database.db");

export async function writeToDatabase(table, primaryKeyValue, updatedData) {
    const primaryKeyColumnName = table === "profileData" ? "profileUUID" : "playerUUID";

    const relevantColumns = Object.keys(updatedData).filter(column => column !== primaryKeyColumnName);

    const columns = [primaryKeyColumnName, ...relevantColumns];

    const updatedValues = relevantColumns.map(column => updatedData[column]);

    const updateQuery = `
        UPDATE ${table}
        SET ${relevantColumns.map(column => `${column} = ?`).join(", ")}
        WHERE ${primaryKeyColumnName} = ?`;

    const updateResult = db.prepare(updateQuery).run(...updatedValues, primaryKeyValue);

    if (updateResult.changes === 0) {
        const placeholders = columns.map(() => "?").join(", ");
        const insertQuery = `
            INSERT INTO ${table} (${columns.join(", ")})
            VALUES (${placeholders})`;

        db.prepare(insertQuery).run(primaryKeyValue, ...updatedValues);
    }

    detailedLog(`In database table ${table}, ${primaryKeyValue}'s info has been updated, data inserted: ${JSON.stringify(updatedData)}`);
}