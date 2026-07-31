import * as fileService from "../services/file.service.js";

export const FileUpload = async (req, res) => {
    try {

        const savedFile = await fileService.uploadFile(req.body);

        res.status(200).json({
            success: true,
            message: "File added successfully",
            savedFile,
        });

    } catch (error) {

        console.error(error);

        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });

    }
};

export const getFiles = async (req, res) => {
    try {

        const files = await fileService.getFiles(
            req.params.roomId
        );

        res.status(200).json({
            success: true,
            files,
        });

    } catch (error) {

        console.error(error);

        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });

    }
};

export const getspecificFile = async (req, res) => {
    try {

        const file = await fileService.getSpecificFile(
            req.params.fileId
        );

        res.status(200).json({
            success: true,
            message: "File fetched",
            file,
        });

    } catch (error) {

        console.error(error);

        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });

    }
};

export const CreateFile = async (req, res) => {
    try {
        console.log(req.body); 
        const savedFile = await fileService.createFile(req.body);

        res.status(200).json({
            success: true,
            message: "File added successfully",
            savedFile,
        });

    } catch (error) {

        console.error(error);

        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });

    }
};

export const deleteFileById = async (req, res) => {
    try {

        await fileService.deleteFileById(req.params.fileId);

        res.status(200).json({
            success: true,
            message: "File deleted successfully",
        });

    } catch (error) {

        console.error(error);

        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });

    }
};