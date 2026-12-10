
require("dotenv").config();

const pool = require("./config/db");

async function buyLaptop(userName) {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        console.log(userName, "requesting laptop...");

        // Acquire a row-level lock
        const result = await client.query(
            `SELECT * FROM products
             WHERE id = 1
             FOR UPDATE`
        );

        const stock = result.rows[0].stock;

        console.log(userName, "found stock:", stock);

        if (stock <= 0) {
            throw new Error("Laptop out of stock");
        }

        await client.query(
            `UPDATE products
             SET stock = stock - 1
             WHERE id = 1`
        );

        await client.query("COMMIT");

        console.log(userName, "purchased successfully!");

    } catch (error) {
        await client.query("ROLLBACK");
        console.log(userName, "failed:", error.message);

    } finally {
        client.release();
    }
}

async function run() {
    await Promise.all([
        buyLaptop("Alice"),
        buyLaptop("Bob")
    ]);

    const result = await pool.query(
        "SELECT * FROM products WHERE id = 1"
    );

    console.log("Final stock:", result.rows[0].stock);

    await pool.end();
}

run();
