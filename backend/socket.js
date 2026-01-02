const { io } = require("./server");
const { verifyToken } = require("./auth");
import { io } from "socket.io-client";




io.use((socket, next) => {
    const token = socket.handshake.auth?.token;

    if (!token || !verifyToken(token)) {
        return next(new Error("Invalid Token"));
    }

    socket.userId = socket.handshake.auth?.userId;
    socket.join(socket.userId);

    console.log("User Connected:", socket.userId);

    next();
});

io.on("connection", (socket) => {
    console.log("Socket Active:", socket.id);

    socket.on("sendMessage", (data) => {
        console.log("Message from UI:", data.message);

        socket.emit("messageDelivered", "Message received");
    });
});

export const socket = io("http://localhost:5000", {
    auth: { token, userId }
});
