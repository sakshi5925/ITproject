import ai from "../config/gemini.js";
import {
    explainPrompt,
    debugPrompt,
    reviewPrompt,
    optimizePrompt,
    generatePrompt,
    complexityPrompt,
    convertPrompt,
    testCasePrompt,
    chatPrompt,
    completePrompt,
} from "../prompts/ai.prompts.js";

const MODEL = "gemini-3.6-flash";


const supportedLanguages = [
    "cpp",
    "c",
    "java",
    "python",
    "javascript",
    "typescript",
];


const validateCodeInput = ({ code, language }) => {
    if (!code) {
        const error = new Error("Code is required");
        error.status = 400;
        throw error;
    }

    if (!language) {
        const error = new Error("Language is required");
        error.status = 400;
        throw error;
    }

    if (!supportedLanguages.includes(language)) {
        const error = new Error("Unsupported language");
        error.status = 400;
        throw error;
    }
};

const validatePromptInput = ({ prompt, language }) => {
    if (!prompt) {
        const error = new Error("Prompt is required");
        error.status = 400;
        throw error;
    }

    if (!language) {
        const error = new Error("Language is required");
        error.status = 400;
        throw error;
    }

    if (!supportedLanguages.includes(language)) {
        const error = new Error("Unsupported language");
        error.status = 400;
        throw error;
    }
};

const validateConversionInput = ({
    code,
    sourceLanguage,
    targetLanguage,
}) => {

    if (!code) {
        const error = new Error("Code is required");
        error.status = 400;
        throw error;
    }

    if (!supportedLanguages.includes(sourceLanguage)) {
        const error = new Error("Unsupported source language");
        error.status = 400;
        throw error;
    }

    if (!supportedLanguages.includes(targetLanguage)) {
        const error = new Error("Unsupported target language");
        error.status = 400;
        throw error;
    }
};

const generateAIResponse = async (prompt) => {
    try {
        const response = await ai.models.generateContent({
            model: MODEL,
            contents: prompt,
        });

        return response.text;
    } catch (err) {
        console.error("Gemini Error:", err);

        const error = new Error(
            "Failed to generate AI response."
        );

        error.status = 500;

        throw error;
    }
};

export const explainCode = async ({ code, language }) => {

    validateCodeInput({ code, language });

    return await generateAIResponse(
        explainPrompt(code, language)
    );
};

export const debugCode = async ({ code, language }) => {

    validateCodeInput({ code, language });

    return await generateAIResponse(
        debugPrompt(code, language)
    );
};

export const reviewCode = async ({ code, language }) => {

    validateCodeInput({ code, language });

    return await generateAIResponse(
        reviewPrompt(code, language)
    );
};

export const optimizeCode = async ({ code, language }) => {

    validateCodeInput({ code, language });

    return await generateAIResponse(
        optimizePrompt(code, language)
    );
};

export const generateCode = async ({ prompt, language }) => {

    validatePromptInput({ prompt, language });

    return await generateAIResponse(
        generatePrompt(prompt, language)
    );
};


export const complexityAnalysis = async ({ code, language }) => {

    validateCodeInput({ code, language });

    return await generateAIResponse(
        complexityPrompt(code, language)
    );
};


export const convertLanguage = async ({
    code,
    sourceLanguage,
    targetLanguage,
}) => {

    validateConversionInput({
        code,
        sourceLanguage,
        targetLanguage,
    });

    return await generateAIResponse(
        convertPrompt(
            code,
            sourceLanguage,
            targetLanguage
        )
    );
};

export const generateTestCases = async ({
    code,
    language,
}) => {

    validateCodeInput({ code, language });

    return await generateAIResponse(
        testCasePrompt(code, language)
    );
};


export const chatWithAI = async ({
    message,
    language,
    code,
}) => {

    if (!message) {
        const error = new Error("Message is required");
        error.status = 400;
        throw error;
    }

    validateCodeInput({ code, language });

    return await generateAIResponse(
        chatPrompt(message, code, language)
    );
};

export const completeCode = async ({
    code,
    language,
}) => {

    validateCodeInput({
        code,
        language,
    });

    return await generateAIResponse(
        completePrompt(code, language)
    );
};