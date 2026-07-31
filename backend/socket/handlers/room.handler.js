import { Message } from "../../modules/Message.js";

export default function registerRoomHandlers(io, socket) {

    socket.on("joinRoom", async (roomId) => {

        socket.join(roomId);

        console.log(`User ${socket.id} joined room ${roomId}`);

        const messages = await Message.find({ roomId })
            .sort({ timestamp: 1 });

        socket.emit("previousMessages", messages);

    });

}