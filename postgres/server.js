require("dotenv").config();

const app = require("./app");

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

async function shutdown() {
    console.log("Shutting down server...");

    server.close(async () => {  //stops accepting new req
        console.log("HTTP server closed");
//wait for active queries to finish then closes them
/*
1. Stops the pool from accepting new requests.
2. Closes idle database connections.
3. Waits for checked-out connections to be returned.
4. Closes those connections.
5. Resolves the Promise when the pool has shut down.
*/
        try {
            await pool.end();
            console.log("Database pool closed");
            process.exit(0);
        } catch (error) {
            console.error(error);
            process.exit(1);
        }
    });
}

process.on("SIGINT", shutdown); //ctrl +c 
process.on("SIGTERM", shutdown);//requests the process to terminate
