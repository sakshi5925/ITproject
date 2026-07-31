import { useState } from "react";
import ReactMarkdown from "react-markdown";

import {
    completeCode,
    explainCode,
    debugCode,
    reviewCode,
    optimizeCode,
    generateTestCases,
    complexityAnalysis,
} from "@/services/ai.service";

export const AIAssistant = ({
    code,
    language,
    setCode,
    aiOutput,
    setAiOutput,
}) => {

    const [action, setAction] = useState("complete");
    const [loading, setLoading] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleAI = async () => {

        try {

            setLoading(true);

            let response;

            switch (action) {

                case "complete":
                    response = await completeCode(code, language);
                    setCode(response);
                    setAiOutput("✅ Code completed successfully.");
                    break;

                case "explain":
                    response = await explainCode(code, language);
                    setAiOutput(response);
                    break;

                case "debug":
                    response = await debugCode(code, language);
                    setAiOutput(response);
                    break;

                case "review":
                    response = await reviewCode(code, language);
                    setAiOutput(response);
                    break;

                case "optimize":
                    response = await optimizeCode(code, language);
                    setAiOutput(response);
                    break;

                case "complexity":
                    response = await complexityAnalysis(code, language);
                    setAiOutput(response);
                    break;

                case "tests":
                    response = await generateTestCases(code, language);
                    setAiOutput(response);
                    break;

                default:
                    break;

            }

        } catch (err) {

            console.error(err);
            setAiOutput("❌ Failed to get AI response.");

        } finally {

            setLoading(false);

        }

    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(aiOutput);

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 1800);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <>

            {/* ================= Main AI Card ================= */}

            <div className="rounded-2xl border border-emerald-500/20 bg-white/5 backdrop-blur-xl shadow-xl">

                <div className="px-5 py-4 border-b border-white/5">

                    <div className="flex items-center justify-between">

                        <div>



                            <p className="text-xs text-gray-400 mt-1">
                                Explain • Debug • Optimize • Review
                            </p>

                        </div>

                    </div>

                </div>

                <div className="p-5 space-y-5">

                    <div className="flex gap-3">

                        <select
                            value={action}
                            onChange={(e) => setAction(e.target.value)}
                            className="flex-1 rounded-xl bg-[#18181b] border border-white/10 px-4 py-3 text-gray-200 focus:border-emerald-400 outline-none transition"
                        >

                            <option value="complete">✨ Complete Code</option>

                            <option value="explain">📖 Explain Code</option>

                            <option value="debug">🐞 Debug Code</option>

                            <option value="review">📝 Review Code</option>

                            <option value="optimize">⚡ Optimize Code</option>

                            <option value="complexity">
                                📊 Complexity Analysis
                            </option>

                            <option value="tests">
                                🧪 Generate Test Cases
                            </option>

                        </select>

                        <button

                            onClick={handleAI}

                            disabled={loading}

                            className="px-7 rounded-xl font-semibold transition-all duration-300 bg-gradient-to-r from-emerald-400 to-green-500 text-black hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/30 disabled:opacity-50"

                        >

                            {loading ? (

                                <span className="flex items-center gap-2">

                                    <div className="h-4 w-4 rounded-full border-2 border-black border-t-transparent animate-spin"></div>

                                    Thinking...

                                </span>

                            ) : (

                                "Run AI"

                            )}

                        </button>

                    </div>
                </div>

                {/* Response */}
                <div className="mt-5">
                    <h3 className="text-[#00FF85] font-semibold mb-2 m-2">
                        AI Response
                    </h3>

                    <div
                        onClick={() => aiOutput && setExpanded(true)}
                        className={`relative
h-32
overflow-hidden
rounded-xl
bg-white/5
border border-white/10
backdrop-blur-sm
p-4
transition-all
duration-300
${aiOutput
                                ? "cursor-pointer hover:border-[#00FF85]/40 hover:bg-white/10"
                                : ""
                            }`}
                    >
                        <div className="text-gray-100 leading-8 text-[16px] overflow-y-auto h-full">
                            <ReactMarkdown
                                components={{
                                    h1: ({ children }) => (
                                        <h1 className="text-3xl font-bold text-white mb-6">{children}</h1>
                                    ),
                                    h2: ({ children }) => (
                                        <h2 className="text-2xl font-semibold text-emerald-300 mt-8 mb-4">
                                            {children}
                                        </h2>
                                    ),
                                    h3: ({ children }) => (
                                        <h3 className="text-xl font-semibold text-emerald-300 mt-6 mb-3">
                                            {children}
                                        </h3>
                                    ),
                                    p: ({ children }) => (
                                        <p className="text-gray-200 mb-4">{children}</p>
                                    ),
                                    strong: ({ children }) => (
                                        <strong className="text-emerald-300 font-semibold">
                                            {children}
                                        </strong>
                                    ),
                                    li: ({ children }) => (
                                        <li className="text-gray-200 ml-6 list-disc mb-2">
                                            {children}
                                        </li>
                                    ),
                                    code: ({ children }) => (
                                        <code className="bg-black/30 px-2 py-1 rounded text-emerald-300">
                                            {children}
                                        </code>
                                    ),
                                    pre: ({ children }) => (
                                        <pre className="bg-black/30 border border-white/10 rounded-xl p-4 overflow-x-auto text-emerald-300 my-4">
                                            {children}
                                        </pre>
                                    ),
                                    hr: () => (
                                        <hr className="border-white/10 my-6" />
                                    ),
                                }}
                            >
                                {aiOutput}
                            </ReactMarkdown>
                        </div>
                        {aiOutput && (
                            <>
                                <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-[#141414] to-transparent pointer-events-none" />

                                <div className="absolute bottom-2 right-3 text-xs text-gray-400">
                                    Click to expand ↗
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>


            {/* Full Screen Modal */}
            {expanded && (
                <div
                    onClick={() => setExpanded(false)}
                    className="fixed inset-0 z-[9999] bg-black/20 backdrop-blur-lg flex items-center justify-center p-8"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-[92%] max-w-6xl h-[90%]
      rounded-3xlbg-white/5
      bg-white/5
      backdrop-blur-xl
      border border-emerald-400/30
      shadow-[0_0_60px_rgba(16,185,129,0.25)]
      overflow-hidden
      flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-8 py-5 border-b border-emerald-400/20 bg-[#1f1f23]/70">
                            <div>
                                <h2 className="text-3xl font-bold text-emerald-300">
                                    🤖 AI Response
                                </h2>


                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={handleCopy}
                                    className={`
        px-5 py-2.5
        rounded-xl
        border
        transition-all
        duration-300
        font-medium
        flex items-center gap-2
        ${copied
                                            ? "bg-emerald-500 text-black border-emerald-400 scale-105 shadow-lg shadow-emerald-500/30"
                                            : "bg-[#00FF85]/10 text-[#00FF85] border-[#00FF85]/30 hover:bg-[#00FF85]/20 hover:scale-105"
                                        }
    `}
                                >
                                    {copied ? (
                                        <>
                                            ✅ Copied!
                                        </>
                                    ) : (
                                        <>
                                            📋 Copy
                                        </>
                                    )}
                                </button>

                                <button
                                    onClick={() => setExpanded(false)}
                                    className="w-10 h-10 rounded-full
            bg-white/10
            text-emerald-300
            hover:bg-red-500
            hover:text-white
            transition"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="flex-1 overflow-y-auto px-10 py-8">
                            <div className="text-gray-100 leading-8 text-[16px] overflow-y-auto h-full">
                                <ReactMarkdown
                                    components={{
                                        h1: ({ children }) => (
                                            <h1 className="text-3xl font-bold text-white mb-6">{children}</h1>
                                        ),
                                        h2: ({ children }) => (
                                            <h2 className="text-2xl font-semibold text-emerald-300 mt-8 mb-4">
                                                {children}
                                            </h2>
                                        ),
                                        h3: ({ children }) => (
                                            <h3 className="text-xl font-semibold text-emerald-300 mt-6 mb-3">
                                                {children}
                                            </h3>
                                        ),
                                        p: ({ children }) => (
                                            <p className="text-gray-200 mb-4">{children}</p>
                                        ),
                                        strong: ({ children }) => (
                                            <strong className="text-emerald-300 font-semibold">
                                                {children}
                                            </strong>
                                        ),
                                        li: ({ children }) => (
                                            <li className="text-gray-200 ml-6 list-disc mb-2">
                                                {children}
                                            </li>
                                        ),
                                        code: ({ children }) => (
                                            <code className="bg-black/30 px-2 py-1 rounded text-emerald-300">
                                                {children}
                                            </code>
                                        ),
                                        pre: ({ children }) => (
                                            <pre className="bg-black/30 border border-white/10 rounded-xl p-4 overflow-x-auto text-emerald-300 my-4">
                                                {children}
                                            </pre>
                                        ),
                                        hr: () => (
                                            <hr className="border-white/10 my-6" />
                                        ),
                                    }}
                                >
                                    {aiOutput}
                                </ReactMarkdown>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </>
    );
};