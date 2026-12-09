
const WebSocket = require("ws");

const server = new WebSocket.Server({ port: 8080 });

server.on("connection", (socket) => {

    console.log("Client connected!");

    socket.on("message", (message) => {

        console.log("Client says:", message.toString());

        socket.send("Hello from Node.js server!");

    });

    socket.on("close", () => {
        console.log("Client disconnected");
    });

});

console.log("WebSocket server running on port 8080");
