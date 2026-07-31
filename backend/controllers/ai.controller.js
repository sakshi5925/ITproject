import * as aiService from "../services/ai.service.js";

export const explainCode = async (req, res) => {
    try {
        const result = await aiService.explainCode(req.body);

        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });
    }
};

export const debugCode = async (req, res) => {
    try {
        const result = await aiService.debugCode(req.body);

        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });
    }
};

export const reviewCode = async (req, res) => {
    try {
        const result = await aiService.reviewCode(req.body);

        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });
    }
};

export const optimizeCode = async (req, res) => {
    try {
        const result = await aiService.optimizeCode(req.body);

        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });
    }
};

export const generateCode = async (req, res) => {
    try {
        const result = await aiService.generateCode(req.body);

        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });
    }
};

export const complexityAnalysis = async (req, res) => {
    try {
        const result = await aiService.complexityAnalysis(req.body);

        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });
    }
};

export const convertLanguage = async (req, res) => {
    try {
        const result = await aiService.convertLanguage(req.body);

        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });
    }
};

export const generateTestCases = async (req, res) => {
    try {
        const result = await aiService.generateTestCases(req.body);

        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });
    }
};

export const chatWithAI = async (req, res) => {
    try {
        const result = await aiService.chatWithAI(req.body);

        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            message: error.message,
        });
    }
};

export const completeCode = async (req, res, next) => {
    try {
        const result = await aiService.completeCode(req.body);

        res.status(200).json({
            success: true,
            data: result,
        });
    } catch (err) {
        next(err);
    }
};