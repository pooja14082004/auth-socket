const express = require("express");
const cors = require("cors");
const http = require("http");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const { Server } = require("socket.io");
const io = new Server(server, {
    cors: { origin: "*" }
});

// =============  API Trigger Route  =============
app.post("/trigger-message", (req, res) => {
    const { userId, message } = req.body;

    io.to(userId).emit("serverMessage", message);

    res.json({ status: "Message sent via socket" });
});

// export to socket.js
module.exports = { app, server, io };

// load socket events
require("./socket");

// start server
server.listen(5000, () => {
    console.log("Backend running on port 5000");
});
