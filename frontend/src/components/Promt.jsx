import { ArrowUp, Bot, Globe, Paperclip } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import logo from "../assets/logo.jpg";
import axios from "axios";
import ReactMarkDown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { tomorrow as codeTheme } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { motion } from "framer-motion";

function Promt() {
  const [inputValue, setInputValue] = useState("");
  const [typeMessage, setTypeMessage] = useState("");
  const [promt, setPromt] = useState([]);
  const [loading, setLoading] = useState(false);
  const promtEndRef = useRef();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const storedPromt = localStorage.getItem(`promtHistory_${user?._id}`);
    if (storedPromt) {
      setPromt(JSON.parse(storedPromt));
    }
  }, []);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      localStorage.setItem(`promtHistory_${user._id}`, JSON.stringify(promt));
    }
  }, [promt]);

  useEffect(() => {
    promtEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [promt, loading]);

  const handlesend = async () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    setTypeMessage(trimmed);
    setInputValue("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.post(
        "http://localhost:4002/api/v1/ai/promt",
        { content: trimmed },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );

      setPromt((prev) => [
        ...prev,
        { role: "user", content: trimmed },
        { role: "assistant", content: data.reply },
      ]);
    } catch (error) {
      setPromt((prev) => [
        ...prev,
        { role: "user", content: trimmed },
        { role: "assistant", content: "Something went wrong with the AI response." },
      ]);
    } finally {
      setLoading(false);
      setTypeMessage(null);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handlesend();
    }
  };

  return (
    <div className="relative flex flex-col h-full w-full overflow-hidden px-4 pb-4 items-center justify-between min-h-screen w-full overflow-hidden px-4 pb-4 bg-gradient-to-br from-[#0f0f2c] via-[#1c1c40] to-[#0a0a1a] text-white">

      {/* Animated background SVG lines */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <svg className="w-full h-full animate-pulse-slow" viewBox="0 0 800 400" preserveAspectRatio="none">
          <path d="M0,100 C200,200 400,0 800,100" stroke="#3b82f6" strokeWidth="0.6" fill="none" opacity="0.2" />
          <path d="M0,200 C200,100 400,300 800,200" stroke="#06b6d4" strokeWidth="0.6" fill="none" opacity="0.2" />
          <path d="M0,300 C200,400 400,200 800,300" stroke="#9333ea" strokeWidth="0.6" fill="none" opacity="0.2" />
        </svg>
      </div>
        
      {/* greeting */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative mt-16 z-10 text-center"
      >
        <div className="flex items-center justify-center gap-2">
          <img src={logo} alt="Logo" className="h-8" />
          <h1 className="text-3xl font-semibold mb-2">Hi, I'm Mrinal's ChatGPT</h1>
        </div>
        <p className="text-gray-300 mt-2">How can I help you?</p>
      </motion.div>

      {/* chat history */}
      <div className="relative z-10 w-full max-w-4xl flex-1 overflow-y-auto mt-6 mb-4 space-y-4 max-h-[60vh] px-1">
        {promt.map((msg, index) => (
          <motion.div
            key={index}
            initial={{ x: msg.role === "user" ? 100 : -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`w-full flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" ? (
              <div className="w-full bg-black/60 text-white rounded-xl px-4 py-3 text-sm whitespace-pre-wrap">
                <ReactMarkDown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    code({ node, inline, className, children, ...props }) {
                      const match = /language-(\w+)/.exec(className || "");
                      return !inline && match ? (
                        <SyntaxHighlighter
                          style={codeTheme}
                          language={match[1]}
                          PreTag="div"
                          className="rounded-lg mt-2"
                          {...props}
                        >
                          {String(children).replace(/\n$/, "")}
                        </SyntaxHighlighter>
                      ) : (
                        <code className="bg-gray-800 px-1 py-0.5 rounded" {...props}>
                          {children}
                        </code>
                      );
                    },
                  }}
                >
                  {msg.content}
                </ReactMarkDown>
              </div>
            ) : (
              <div className="w-[30%] bg-blue-700 text-white rounded-xl px-4 py-2 text-sm whitespace-pre-wrap">{msg.content}</div>
            )}
          </motion.div>
        ))}

        {loading && typeMessage && (
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="w-[30%] self-end mt-auto break-words bg-blue-700 text-white rounded-xl px-4 py-2 text-sm whitespace-pre-wrap"
          >
            {typeMessage}
          </motion.div>
        )}
        {loading && (
          <div className="flex justify-start w-full">
            <div className="bg-blue-700 text-white px-4 py-2 rounded-xl text-sm animate-pulse">
              Loading...
            </div>
          </div>
        )}

        <div ref={promtEndRef} />
      </div>

      {/* input box */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 w-full max-w-4xl mt-5"
      >
        <div className="bg-[#2f2f2f] rounded-[2rem] px-4 py-5 shadow-md">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message Mayank'GPT"
            className="bg-transparent w-full text-white placeholder-gray-400 text-lg outline-none"
          />

          <div className="flex items-center justify-between mt-4 gap-4">
            <div className="flex gap-2">
              <button className="flex items-center gap-2 border border-blue-500 text-white text-base px-3 py-1.5 rounded-full hover:bg-gray-600 transition">
                <Bot className="w-4 h-4" />
                Mayank'sThink (R1)
              </button>
              <button className="flex items-center gap-2 border border-gray-500 text-white text-base px-3 py-1.5 rounded-full hover:bg-gray-600 transition">
                <Globe className="w-4 h-4" />
                Search
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button className="text-gray-400 hover:text-white transition">
                <Paperclip className="w-5 h-5" />
              </button>
              <button
                onClick={handlesend}
                className="bg-gray-500 hover:bg-blue-900 p-2 rounded-full text-white transition"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Promt;