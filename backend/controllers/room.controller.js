import * as roomService from "../services/room.service.js";

export const createRoom = async (req, res) => {
    try {
        const room = await roomService.createRoom(req.body);

        res.status(201).json(room);
    } catch (error) {
        console.error(error);

        res.status(error.status || 500).json({
            message: error.message,
        });
    }
};

export const getRoomDetails = async (req, res) => {
    try {
        const room = await roomService.getRoomDetails(
            req.params.roomId
        );

        res.status(200).json(room);
    } catch (error) {
        console.error(error);

        res.status(error.status || 500).json({
            message: error.message,
        });
    }
};

export const joinRoom = async (req, res) => {
    try {
        const room = await roomService.joinRoom(
            req.params.roomId,
            req.body.userId
        );

        res.status(200).json({
            message: "Joined room successfully",
            room,
        });
    } catch (error) {
        console.error(error);

        res.status(error.status || 500).json({
            message: error.message,
        });
    }
};

export const getRooms = async (req, res) => {
    try {
        const rooms = await roomService.getRooms(
            req.params.userId
        );

        res.status(200).json({
            success: true,
            rooms,
        });
    } catch (error) {
        console.error(error);

        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });
    }
};

export const updateFile = async (req, res) => {
    try {
        const updatedFile = await roomService.updateFile(
            req.params.fileId,
            req.body.content
        );

        res.status(200).json({
            success: true,
            updatedFile,
        });
    } catch (error) {
        console.error(error);

        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });
    }
};