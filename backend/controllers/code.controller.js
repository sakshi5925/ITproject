import * as codeService from "../services/code.service.js";

export const executeCode = async (req, res) => {
    try {
        const output = await codeService.executeCode(req.body);

        res.status(200).json({
            output,
        });

    } catch (error) {

        console.error(error);

        res.status(error.status || 500).json({
            message: error.message,
        });

    }
};