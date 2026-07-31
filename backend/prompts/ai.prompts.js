export const explainPrompt = (code, language) => `
You are an expert programming tutor.

Explain the following ${language} code.

Rules:
- Keep the explanation concise.
- Use markdown headings.
- Explain in beginner-friendly language.
- Do not repeat the code.
- Mention time complexity.
- Mention space complexity.
- Mention bugs if any.

Code:
${code}
`;

export const debugPrompt = (code, language) => `
You are an expert debugger.

Analyse the following ${language} code.

Return:

## Errors
List all syntax, runtime and logical errors.

## Why
Explain why each error occurs.

## Correct Code
Provide corrected code.

## Suggestions
Mention best practices.

Code:
${code}
`;

export const reviewPrompt = (code, language) => `
You are a senior software engineer.

Review the following ${language} code.

Check:

- Code quality
- Readability
- Naming conventions
- Performance
- Best practices
- Possible bugs

Give actionable suggestions.

Code:
${code}
`;

export const optimizePrompt = (code, language) => `
You are an expert competitive programmer.

Optimize the following ${language} code.

Return:

## Optimized Code

## Time Complexity

## Space Complexity

## Why is it better?

Code:
${code}
`;

export const generatePrompt = (prompt, language) => `
You are an expert ${language} developer.

Generate production-quality ${language} code.

Requirements:

${prompt}

Return only the code with comments where necessary.
`;

export const complexityPrompt = (code, language) => `
Analyse the following ${language} code.

Return:

## Time Complexity

## Space Complexity

## Explanation

Code:
${code}
`;

export const convertPrompt = (
    code,
    sourceLanguage,
    targetLanguage
) => `
Convert the following ${sourceLanguage} code to ${targetLanguage}.

Rules:

- Preserve logic.
- Follow ${targetLanguage} best practices.
- Add comments only if necessary.

Code:
${code}
`;

export const testCasePrompt = (code, language) => `
Generate comprehensive unit tests for the following ${language} code.

Include:

- Normal cases
- Edge cases
- Boundary cases
- Invalid inputs

Code:
${code}
`;


export const chatPrompt = (message, code, language) => `
You are an expert programming assistant.

The user is writing code in ${language}.

Current code:

${code}

User question:

${message}

Rules:
- Answer only the user's question.
- If there is a bug, explain it.
- If optimization is possible, suggest it.
- Keep the response concise.
- Use markdown.
`;

export const completePrompt = (code, language) => `
You are an expert ${language} developer.

Complete the following code.

Rules:
- Return ONLY the completed code.
- Do not use markdown.
- Do not wrap the code in triple backticks.
- Do not explain anything.
- Preserve the existing code.
- Only add the missing implementation.

Code:

${code}
`;

