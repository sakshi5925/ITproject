export default function registerCodeHandlers(io, socket) {

    socket.on("codeUpdate", (data) => {

        io.to(data.roomId).emit(
            "changeCode",
            data.newCode,
            data.activeFile
        );

    });

}