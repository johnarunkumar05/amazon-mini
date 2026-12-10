
require("dotenv").config();

const pool = require("./config/db");
console.log("DB_USER:", process.env.DB_USER);
console.log("DB_PASSWORD exists:", typeof process.env.DB_PASSWORD === "string");
async function transferMoney(fromId, toId, amount) {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Deduct money from sender only if sufficient balance exists
        const debit = await client.query(
            `UPDATE accounts
             SET balance = balance - $1
             WHERE id = $2 AND balance >= $1
             RETURNING *`,
            [amount, fromId]
        );

        if (debit.rowCount === 0) {
            throw new Error("Sender not found or insufficient balance");
        }

        // Credit receiver
        const credit = await client.query(
            `UPDATE accounts
             SET balance = balance + $1
             WHERE id = $2
             RETURNING *`,
            [amount, toId]
        );

        if (credit.rowCount === 0) {
            throw new Error("Receiver not found");
        }

        await client.query("COMMIT");

        console.log("Transfer successful!");
        console.log("Sender:", debit.rows[0]);
        console.log("Receiver:", credit.rows[0]);

    } catch (error) {
        await client.query("ROLLBACK");
        console.error("Transfer failed:", error.message);

    } finally {
        client.release();
        await pool.end();
    }
}

transferMoney(2, 1, 3000);
