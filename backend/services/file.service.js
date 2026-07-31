import File from "../modules/File.js";
import Room from "../modules/Room.js";


export const uploadFile = async ({
    filename,
    content,
    owner,
    roomId,
}) => {

    if (
        filename == null ||
        content == null ||
        owner == null ||
        roomId == null
    ) {
        const error = new Error("Something Missing in file Upload");
        error.status = 400;
        throw error;
    }

    const room = await Room.findOne({
        room_id: roomId,
    });

    if (!room) {
        const error = new Error("Room Not Found");
        error.status = 404;
        throw error;
    }

    const savedFile = await File.create({
        filename,
        content,
        owner,
    });

    room.files.push(savedFile._id);

    await room.save();

    return savedFile;
};

export const getFiles = async (roomId) => {

    const room = await Room.findOne({
        room_id: roomId,
    });

    if (!room) {
        const error = new Error("Room Not Found");
        error.status = 404;
        throw error;
    }

    const files = await File.find({
        _id: {
            $in: room.files,
        },
    });

    return files;
};

export const getSpecificFile = async (fileId) => {

    if (!fileId) {
        const error = new Error("File Id required");
        error.status = 400;
        throw error;
    }

    const file = await File.findById(fileId);

    if (!file) {
        const error = new Error("File not found");
        error.status = 404;
        throw error;
    }

    return file;
};


export const createFile = async ({
    filename,
    content,
    owner,
    roomId,
}) => {

    return await uploadFile({
        filename,
        content,
        owner,
        roomId,
    });

};

export const deleteFileById = async (fileId) => {

    const deletedFile = await File.findByIdAndDelete(fileId);

    if (!deletedFile) {
        const error = new Error("File not found");
        error.status = 404;
        throw error;
    }

    await Room.updateMany(
        {
            files: fileId,
        },
        {
            $pull: {
                files: fileId,
            },
        }
    );

    return deletedFile;
};