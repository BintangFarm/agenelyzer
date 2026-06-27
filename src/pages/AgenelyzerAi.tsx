import { useState, useRef, useEffect } from "react";
import { Bot, User, Send, Sparkles, Loader2 } from "lucide-react";
import { GoogleGenerativeAI } from "@google/generative-ai";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
}

export default function AgenelyzerAi() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "ai",
      content: "Halo! Saya AgenelyzerAi. Ada yang bisa saya bantu terkait analisis bisnis, strategi produk, atau masalah operasional Anda hari ini?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<any>(null);

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
  const genAI = new GoogleGenerativeAI(apiKey);

  useEffect(() => {
    if (!apiKey) return;
    try {
      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
        systemInstruction: "Kamu adalah AgenelyzerAi, asisten AI canggih untuk platform Agenelyzer yang membantu penjual e-commerce menganalisis toko, kesehatan produk, ROAS, strategi pricing, dan memberikan tips operasional bisnis yang cerdas. Selalu berikan jawaban yang informatif, terstruktur dengan markdown, dan proaktif.",
      });
      chatSessionRef.current = model.startChat({
        history: [],
      });
    } catch (e) {
      console.error("Gagal inisialisasi model Gemini:", e);
    }
  }, [apiKey]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: userMsg,
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInput("");
    setIsLoading(true);

    if (!apiKey) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: "ai",
            content: "⚠️ **Sistem Error**: API Key Gemini belum dikonfigurasi. Silakan tambahkan `VITE_GEMINI_API_KEY=kunci_rahasia_anda` ke dalam file `.env` di root proyek ini.",
          },
        ]);
        setIsLoading(false);
      }, 1000);
      return;
    }

    try {
      if (!chatSessionRef.current) {
        throw new Error("Sesi chat belum siap");
      }
      
      const result = await chatSessionRef.current.sendMessage(userMsg);
      const aiReply = result.response.text();
      
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "ai",
          content: aiReply,
        },
      ]);
    } catch (error) {
      console.error("Error memanggil API Gemini:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "ai",
          content: "Maaf, terjadi kesalahan saat menghubungi server AI. Pastikan koneksi internet Anda stabil atau cek kembali kuota API Anda.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-6 py-4 flex items-center gap-3 flex-shrink-0 transition-colors duration-300">
        <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-lg">
           <Bot className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">AgenelyzerAi</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Asisten Bisnis Cerdas Anda</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-4 max-w-4xl mx-auto ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
              msg.role === "user" 
                ? "bg-blue-600 text-white" 
                : "bg-gradient-to-br from-blue-500 to-indigo-600 text-white"
            }`}>
              {msg.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>
            
            <div className={`flex-1 rounded-2xl px-6 py-4 ${
              msg.role === "user"
                ? "bg-blue-600 text-white ml-12 rounded-tr-sm"
                : "bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-800 dark:text-gray-200 mr-12 rounded-tl-sm shadow-sm transition-colors duration-300"
            }`}>
              <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-4 max-w-4xl mx-auto">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl rounded-tl-sm px-6 py-4 shadow-sm flex items-center gap-2">
              <Loader2 className="w-5 h-5 text-blue-600 dark:text-blue-400 animate-spin" />
              <span className="text-gray-500 dark:text-gray-400 text-sm animate-pulse">AgenelyzerAi sedang berpikir...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 p-4 md:p-6 transition-colors duration-300 pb-8">
        <div className="max-w-4xl mx-auto relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ketik pesan Anda ke AgenelyzerAi..."
            className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white rounded-xl pl-4 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-[60px] max-h-[200px] transition-colors duration-300 shadow-sm"
            rows={1}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 dark:disabled:bg-slate-700 text-white rounded-lg transition-colors flex items-center justify-center shadow-sm"
          >
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        </div>
        <div className="text-center mt-3">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            AgenelyzerAi dapat membuat kesalahan. Harap periksa informasi penting terkait analisis Anda.
          </p>
        </div>
      </div>
    </div>
  );
}
