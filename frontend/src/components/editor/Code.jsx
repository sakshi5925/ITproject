import Editor from "@monaco-editor/react";

export const Code = ({
  code,
  setCode,
  language,
  setLanguage,
  filename,
}) => {
  return (
    <div className="flex h-full flex-col bg-[#1A1A1A] text-white p-3">

      {/* Toolbar */}
      <div className="flex items-center gap-4 mb-2">
        <label className="text-sm font-semibold text-gray-300">
          LANGUAGE
        </label>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-[#0D0D0D] text-white border border-[#1E90FF]/40 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#00FF85]"
        >
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="c">C</option>
          <option value="cpp">C++</option>
        </select>

        {filename && (
          <span className="ml-auto text-xs text-gray-500">
            📄 {filename}
          </span>
        )}
      </div>

      {/* Editor */}
      <div className="flex-1 min-h-0 rounded-lg overflow-hidden border border-white/5">
        <Editor
          height="100%"
          theme="vs-dark"
          language={language}
          value={code}
          onChange={setCode}
          options={{
            minimap: { enabled: false },
            fontSize: 15,
            lineHeight: 22,
            automaticLayout: true,
            scrollBeyondLastLine: false,
          }}
        />
      </div>

    </div>
  );
};