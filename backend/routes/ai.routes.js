import express from "express";

import {
    explainCode,
    debugCode,
    reviewCode,
    optimizeCode,
    generateCode,
    complexityAnalysis,
    convertLanguage,
    generateTestCases,
    chatWithAI,
    completeCode,
} from "../controllers/ai.controller.js";

const router = express.Router();

router.post("/explain", explainCode);
router.post("/debug", debugCode);
router.post("/review", reviewCode);
router.post("/optimize", optimizeCode);
router.post("/generate", generateCode);
router.post("/complexity", complexityAnalysis);
router.post("/convert", convertLanguage);
router.post("/testcases", generateTestCases);
router.post("/chat", chatWithAI);
router.post("/complete",completeCode);

export default router;