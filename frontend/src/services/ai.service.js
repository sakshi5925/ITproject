import api from "./api";

export const completeCode = async (code, language) => {
  const res = await api.post("/api/ai/complete", {
    code,
    language,
  });

  return res.data.data;
};

export const explainCode = async (code, language) => {
  const res = await api.post("/api/ai/explain", {
    code,
    language,
  });

  return res.data.data;
};

export const debugCode = async (code, language) => {
  const res = await api.post("/api/ai/debug", {
    code,
    language,
  });

  return res.data.data;
};

export const reviewCode = async (code, language) => {
  const res = await api.post("/api/ai/review", {
    code,
    language,
  });

  return res.data.data;
};

export const optimizeCode = async (code, language) => {
  const res = await api.post("/api/ai/optimize", {
    code,
    language,
  });

  return res.data.data;
};

export const complexityAnalysis = async (code, language) => {
  const res = await api.post("/api/ai/complexity", {
    code,
    language,
  });

  return res.data.data;
};

export const generateTestCases = async (code, language) => {
  const res = await api.post("/api/ai/testcases", {
    code,
    language,
  });

  return res.data.data;
};