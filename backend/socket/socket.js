import { Server } from "socket.io";
import registerHandlers from "./registerHandlers.js";

export const initSocket = (server) => {
    const io = new Server(server, {
        cors: {
            origin: [
                "http://localhost:5173",
                "http://localhost:5174",
            ],
            methods: ["GET", "POST"],
            credentials: true,
        },
    });

    registerHandlers(io);
};