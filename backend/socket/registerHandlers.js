import registerRoomHandlers from "./handlers/room.handler.js";
import registerChatHandlers from "./handlers/chat.handler.js";
import registerCodeHandlers from "./handlers/code.handler.js";

export default function registerHandlers(io) {
    io.on("connection", (socket) => {
        console.log(`User Connected: ${socket.id}`);

        registerRoomHandlers(io, socket);
        registerChatHandlers(io, socket);
        registerCodeHandlers(io, socket);
    });
}