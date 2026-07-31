import { Message } from "../../modules/Message.js";

export default function registerChatHandlers(io, socket) {

    socket.on("send_message", async (data) => {

        const { roomId, username, message } = data;

        const newMessage = await Message.create({
            roomId,
            username,
            message,
        });

        io.to(roomId).emit(
            "receivedmessage",
            newMessage
        );

    });

}