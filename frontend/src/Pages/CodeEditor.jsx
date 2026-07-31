import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { useSocket } from "@/contexts/SocketContext";
import { Code } from "@/components/editor/Code.jsx";
import { OutputConsole } from "@/components/editor/Output.jsx";
import { Sidebar } from "@/components/editor/Sidebar.jsx";
import { useAuth } from "@/contexts/AuthContext";
import { updateFile } from "@/services/room.service";
import { AIAssistant } from "@/components/editor/AIAssistant.jsx";



export const CodeEditor = () => {
  const { roomId } = useParams();
  const { socket } = useSocket();
  const [code, setCode] = useState("// Write your code here...");
  const [language, setLanguage] = useState("javascript");
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [activeFile, setActiveFile] = useState("");
  const { user } = useAuth();
  const [aiOutput, setAiOutput] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const activeFileRef = useRef(activeFile);

  useEffect(() => {
    activeFileRef.current = activeFile;
  }, [activeFile]);



  useEffect(() => {
    if (!socket) return;

    socket.emit("joinRoom", roomId);

    socket.on("previousMessages", (oldMessages) => {
      setMessages(oldMessages);
    });

    socket.on("receivedmessage", (newMessage) => {
      setMessages((prev) => [...prev, newMessage]);
    });

    socket.on("changeCode", (newCode, incomingFile) => {
      if (activeFileRef.current === incomingFile) {
        setCode(newCode);
      }
    });

    return () => {

      socket.off("previousMessages");
      socket.off("receivedmessage");
      socket.off("changeCode");
    };
  }, [socket, roomId]);

  const saveTimeout = useRef(null);

  const handleCodeChange = async (newCode) => {
    setCode(newCode);

    if (!socket) return;

    socket.emit("codeUpdate", {
      roomId,
      newCode,
      activeFile: activeFileRef.current,
    });

    if (saveTimeout.current) {
      clearTimeout(saveTimeout.current);
    }

    saveTimeout.current = setTimeout(async () => {
      if (!activeFileRef.current) return;

      try {
        await updateFile(activeFileRef.current, newCode);
      } catch (err) {
        console.error("Failed to save file:", err);
      }
    }, 500);
  };


  const handleSendButton = () => {
    if (!socket) return;

    if (message.trim() && user) {
      socket.emit("send_message", {
        roomId,
        username: user.username,
        message,
      });

      setMessage("");
    }
  };

  useEffect(() => {
    return () => {
      if (saveTimeout.current) {
        clearTimeout(saveTimeout.current);
      }
    };
  }, []);

  return (
    <div className="flex h-screen bg-zinc-900 overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        roomId={roomId}
        setCode={setCode}
        handleCodeChange={handleCodeChange}
        code={code}
        language={language}
        activeFile={activeFile}
        setActiveFile={setActiveFile}
      />

      <div className="flex flex-col flex-1 min-w-0">

        {/* Monaco Editor */}
        <div className="flex-1 min-h-0">
          <Code
            code={code}
            setCode={handleCodeChange}
            language={language}
            setLanguage={setLanguage}
            filename={activeFile}
          />
        </div>

        {/* AI Assistant */}
        <div className="px-3">
          <button
            onClick={() => setShowAI(!showAI)}
            className="w-full flex justify-between items-center rounded-lg border border-white/10 bg-[#181818] px-4 py-2"
          >
            <span>🤖 AI Assistant</span>
            <span>{showAI ? "▲" : "▼"}</span>
          </button>

          {showAI && (
            <div className="mt-2">
              <AIAssistant
                code={code}
                language={language}
                setCode={handleCodeChange}
                aiOutput={aiOutput}
                setAiOutput={setAiOutput}
              />
            </div>
          )}
        </div>

        {/* Output Console */}
        <div className="px-3 pb-3">

          <button
            onClick={() => setShowOutput(!showOutput)}
            className="w-full flex justify-between items-center rounded-lg border border-white/10 bg-[#181818] px-4 py-2"
          >
            <span>▶ Output Console</span>
            <span>{showOutput ? "▲" : "▼"}</span>
          </button>

          {showOutput && (
            <OutputConsole
              code={code}
              language={language}
            />
          )}

        </div>

      </div>

      {/* Chat Box */}
      <div className="w-80 border-l border-gray-700 bg-zinc-900 flex flex-col">
        <div className="p-4 border-b border-gray-700">
          <h2 className="text-lg text-white font-semibold">💬 ChatBox</h2>
        </div>

        <div className="flex-1 overflow-y-auto bg-zinc-800 p-3">
          {messages.map((msg, index) => (
            <div key={index} className="text-white text-sm mb-2 break-words">
              <span className="text-blue-400 font-semibold">{msg.username}:</span>{" "}
              <span className="text-gray-200">{msg.message}</span>
            </div>
          ))}
        </div>

        {/* Chat Input */}
        <div className="p-3 border-t border-gray-700 bg-zinc-900">
          <div className="flex gap-2">
            <input
              type="text"
              className="flex-1 p-2 bg-zinc-800 text-white rounded border border-gray-600 focus:outline-none focus:border-blue-500"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSendButton();
                }
              }}
            />
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleSendButton}
              disabled={!user}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
