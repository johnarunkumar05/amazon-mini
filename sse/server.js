//no need third party library as broswer support is there

const http = require("http");

const server = http.createServer((req, res) => {

    if (req.url === "/events") {

        res.writeHead(200, {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            "Connection": "keep-alive"
        });

        let count = 0;

        const interval = setInterval(() => {

            count++;

            res.write(`data: Update number ${count}\n\n`);

        }, 2000);

        req.on("close", () => {
            clearInterval(interval);
            console.log("Client disconnected");
        });

        return;
    }

    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    res.end(`
        <h2>SSE </h2>
        <p id="output">Waiting for updates...</p>

        <script>
            const events = new EventSource("/events");

            events.onmessage = (event) => {
                document.getElementById("output").innerText =
                    event.data;
            };
        </script>
    `);

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
