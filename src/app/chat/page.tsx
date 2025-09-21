"use client";
import React, { useState, useRef, useEffect } from "react";
import { Paperclip, Send, Smile, UserCircle, CheckCircle, Loader2, Lock } from "lucide-react";

// Dummy data for sidebar conversations
const conversations = [
  {
    id: 1,
    name: "Amit (Sender)",
    avatar: "/profile-1.jpg",
    lastMessage: "Thanks for confirming!",
    unread: 2,
    context: "Send Documents to Delhi",
    online: true,
    kyc: true,
  },
  {
    id: 2,
    name: "Sneha (Traveler)",
    avatar: "/profile-4.jpg",
    lastMessage: "Parcel delivered!",
    unread: 0,
    context: "Business Trip to Pune",
    online: false,
    kyc: true,
  },
  {
    id: 3,
    name: "Priya (Sender)",
    avatar: "/profile-2.jpg",
    lastMessage: "Can you share OTP?",
    unread: 1,
    context: "Medicine Delivery",
    online: true,
    kyc: false,
  },
];

// Dummy messages for selected chat
const dummyMessages = [
  {
    id: 1,
    sender: "me",
    text: "Hi Amit, I will be in Delhi tomorrow.",
    time: "09:30 AM",
    type: "text",
  },
  {
    id: 2,
    sender: "Amit",
    text: "Great! Can you deliver my documents?",
    time: "09:31 AM",
    type: "text",
  },
  {
    id: 3,
    sender: "me",
    text: "Sure, please share the OTP for handover.",
    time: "09:32 AM",
    type: "text",
  },
  {
    id: 4,
    sender: "Amit",
    text: "Here is the OTP: 123456",
    time: "09:33 AM",
    type: "text",
  },
  {
    id: 5,
    sender: "Amit",
    text: "Here is the OTP: 123456",
    time: "09:33 AM",
    type: "text",
  },
  {
    id: 6,
    sender: "Amit",
    text: "[file] document.pdf",
    time: "09:34 AM",
    type: "file",
  },
];

export default function ChatPage() {
  const [selectedConv, setSelectedConv] = useState(conversations[0]);
  const [messages, setMessages] = useState(dummyMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const inputRef = useRef(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Simulate real-time typing indicator
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isTyping) {
      timer = setTimeout(() => setIsTyping(false), 1500);
    }
    return () => clearTimeout(timer);
  }, [isTyping]);

  // Handle sending message
  const handleSend = () => {
    if (input.trim() || file) {
      setMessages([
        ...messages,
        {
          id: messages.length + 1,
          sender: "me",
          text: file ? `[file] ${file.name}` : input,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          type: file ? "file" : "text",
        },
      ]);
      setInput("");
      setFile(null);
    }
  };

  // Handle file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-950/60 via-black/90 to-blue-800/40 text-white pt-20">
      {/* Sidebar */}
      {sidebarOpen && (
        <aside className="bg-black/80 border-r border-blue-800 flex flex-col transition-all duration-300">
          <div className="p-4 border-b border-blue-800 flex items-center justify-between">
            <h2 className="text-xl font-bold">Chats</h2>
            <button
              className="text-blue-400 hover:text-blue-600 p-1 rounded-full"
              onClick={() => setSidebarOpen(false)}
              title="Hide sidebar"
            >
              &lt;
            </button>
          </div>
          <div className="px-4 py-2 border-b border-blue-800">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-3 py-2 rounded-full bg-blue-900/20 text-blue-200 focus:outline-none focus:bg-blue-900/40"
            />
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                className={`flex items-center gap-3 px-4 py-3 cursor-pointer border-b border-blue-900/30 hover:bg-blue-900/10 transition-all ${selectedConv.id === conv.id ? "bg-blue-900/20" : ""}`}
                onClick={() => setSelectedConv(conv)}
              >
                <img src={conv.avatar} alt={conv.name} className="w-10 h-10 rounded-full border-2 border-blue-700 object-cover" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{conv.name}</span>
                    {conv.kyc && <CheckCircle size={14} className="text-blue-400" />}
                    {conv.online && <span className="ml-1 text-xs text-green-400">● Online</span>}
                  </div>
                  <div className="text-xs text-blue-300">{conv.context}</div>
                  <div className="text-xs text-gray-400 truncate max-w-[120px]">{conv.lastMessage}</div>
                </div>
                {conv.unread > 0 && (
                  <span className="bg-blue-600 text-white rounded-full px-2 py-1 text-xs font-bold">{conv.unread}</span>
                )}
              </div>
            ))}
          </div>
        </aside>
      )}
      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-4 px-4 py-4 border-b border-blue-800 bg-black/80">
          {!sidebarOpen && (
            <button
              className="text-blue-400 hover:text-blue-600 p-1 rounded-full mr-2"
              onClick={() => setSidebarOpen(true)}
              title="Show sidebar"
            >
              &gt;
            </button>
          )}
          <img src={selectedConv.avatar} alt={selectedConv.name} className="w-12 h-12 rounded-full border-2 border-blue-700 object-cover" />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-white">{selectedConv.name}</span>
              {selectedConv.kyc && <CheckCircle size={16} className="text-blue-400" />}
              {selectedConv.online && <span className="ml-1 text-xs text-green-400">● Online</span>}
            </div>
            <div className="text-xs text-blue-300">{selectedConv.context}</div>
          </div>
          <div className="ml-auto flex gap-3">
            <button className="px-3 py-2 rounded-full bg-blue-600 text-white font-bold shadow hover:bg-blue-700 transition-colors duration-200 flex items-center gap-2 text-sm">
              <Lock size={16} /> Release Payment
            </button>
            <button className="px-3 py-2 rounded-full bg-white/10 text-blue-300 font-bold shadow hover:bg-blue-600 hover:text-white transition-colors duration-200 text-sm">Report</button>
          </div>
        </div>
        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 bg-gradient-to-br from-blue-950/20 via-black/60 to-blue-800/10">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}> 
              <div className={`max-w-2xl flex flex-col ${msg.sender === "me" ? "items-end" : "items-start"}`}>
                <div className={`flex items-center gap-2 mb-1 ${msg.sender === "me" ? "flex-row-reverse" : ""}`}>
                  <UserCircle size={24} className={msg.sender === "me" ? "text-blue-400" : "text-blue-300"} />
                  <span className="text-xs text-gray-400">{msg.time}</span>
                </div>
                {msg.type === "text" ? (
                  <div className={`px-4 py-2 rounded-2xl shadow ${msg.sender === "me" ? "bg-blue-600 text-white" : "bg-white/10 text-blue-200"}`}>{msg.text}</div>
                ) : (
                  <div className={`px-4 py-2 rounded-2xl shadow border border-blue-700 bg-white/10 text-blue-200 flex items-center gap-2`}>
                    <Paperclip size={16} /> {msg.text.replace('[file] ', '')}
                  </div>
                )}
              </div>
            </div>
          ))}
          {/* Typing indicator */}
          {isTyping && (
            <div className="flex justify-start items-center gap-2">
              <Loader2 size={18} className="animate-spin text-blue-400" />
              <span className="text-blue-400 text-sm">Amit is typing...</span>
            </div>
          )}
        </div>
        {/* Input */}
        <div className="px-4 py-4 border-t border-blue-800 bg-black/80 flex items-center gap-3">
          <button className="p-2 rounded-full bg-white/10 text-blue-300 hover:bg-blue-600 hover:text-white transition-colors duration-200">
            <Smile size={20} />
          </button>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => { setInput(e.target.value); setIsTyping(true); }}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 rounded-2xl bg-blue-900/20 text-blue-200 focus:outline-none focus:bg-blue-900/40"
          />
          <label className="p-2 rounded-full bg-white/10 text-blue-300 hover:bg-blue-600 hover:text-white transition-colors duration-200 cursor-pointer">
            <Paperclip size={20} />
            <input type="file" className="hidden" onChange={handleFileChange} />
          </label>
          {file && (
            <span className="text-xs text-blue-400">{file.name}</span>
          )}
          <button
            className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200"
            onClick={handleSend}
          >
            <Send size={20} />
          </button>
        </div>
      </main>
    </div>
  );
}
