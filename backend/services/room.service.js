import mongoose from "mongoose";
import Room from "../modules/Room.js";
import { User } from "../modules/User.js";
import File from "../modules/File.js";

export const createRoom = async ({ roomId, roomName, ownerId }) => {
    if (!mongoose.Types.ObjectId.isValid(ownerId)) {
        const error = new Error("Invalid owner ID format");
        error.status = 400;
        throw error;
    }

    const owner = await User.findById(ownerId);

    if (!owner) {
        const error = new Error("User not found");
        error.status = 404;
        throw error;
    }

    const existingRoom = await Room.findOne({ room_id: roomId });

    if (existingRoom) {
        const error = new Error("Room already exists");
        error.status = 400;
        throw error;
    }

    const newRoom = await Room.create({
        room_id: roomId,
        room_name: roomName,
        owner: owner._id,
        collaborators: [owner._id],
    });

    return newRoom;
};

export const getRoomDetails = async (roomId) => {
    const room = await Room.findOne({ room_id: roomId })
        .populate("collaborators", "username");

    if (!room) {
        const error = new Error("Room not found");
        error.status = 404;
        throw error;
    }

    return {
        room_id: room.room_id,
        room_name: room.room_name,
        collaborators: room.collaborators.map((user) => ({
            name: user.username,
        })),
    };
};

export const joinRoom = async (roomId, userId) => {
    const room = await Room.findOne({ room_id: roomId });

    if (!room) {
        const error = new Error("Room not found");
        error.status = 404;
        throw error;
    }

    const user = await User.findById(userId);

    if (!user) {
        const error = new Error("User not found");
        error.status = 404;
        throw error;
    }

    if (!room.collaborators.includes(user._id)) {
        room.collaborators.push(user._id);
        await room.save();
    }

    return room;
};

export const getRooms = async (userId) => {
    if (!userId) {
        const error = new Error("UserId required");
        error.status = 400;
        throw error;
    }

    const rooms = await Room.find({
        collaborators: userId,
    })
        .populate("owner", "name email")
        .populate("collaborators", "name email");

    return rooms;
};

export const updateFile = async (fileId, content) => {
    const updatedFile = await File.findByIdAndUpdate(
        fileId,
        { content },
        { new: true }
    );

    if (!updatedFile) {
        const error = new Error("File not found");
        error.status = 404;
        throw error;
    }

    return updatedFile;
};