"use client";

import { useEffect, useRef, useState } from "react";

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }>;
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string | Array<{ type: string; text?: string; image?: string }>;
}

export default function FlyhiiAIChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recognition, setRecognition] = useState<SpeechRecognitionLike | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const emptyFileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    if (typeof window !== "undefined" && (win.SpeechRecognition || win.webkitSpeechRecognition)) {
      const SpeechRecognition = (win.SpeechRecognition || win.webkitSpeechRecognition)!;
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;

      rec.onresult = (event: SpeechRecognitionEventLike) => {
        let currentTranscript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            currentTranscript += event.results[i][0].transcript;
          }
        }
        if (currentTranscript) {
          setInput((prev) => prev + (prev ? " " : "") + currentTranscript);
        }
      };

      rec.onerror = () => {
        setIsRecording(false);
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      setRecognition(rec);
    }
  }, []);

  const toggleRecording = () => {
    if (!recognition) return alert("Speech recognition is not supported in this browser.");
    if (isRecording) {
      recognition.stop();
      setIsRecording(false);
    } else {
      recognition.start();
      setIsRecording(true);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!input.trim() && !selectedImage) || isLoading) return;

    let messageContent: ChatMessage["content"] = input;
    if (selectedImage) {
      messageContent = [
        { type: "text", text: input || "Describe this image" },
        { type: "image", image: selectedImage },
      ];
    }

    const userMessage: ChatMessage = { id: Date.now().toString(), role: "user", content: messageContent };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setSelectedImage(null);
    if (isRecording && recognition) {
      recognition.stop();
    }
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok || !response.body) throw new Error("Network response was not ok");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let done = false;
      const aiMessage: ChatMessage = { id: (Date.now() + 1).toString(), role: "assistant", content: "" };

      setMessages((prev) => [...prev, aiMessage]);

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          aiMessage.content = (aiMessage.content as string) + chunk;
          setMessages((prev) => [...prev.slice(0, -1), { ...aiMessage }]);
        }
      }

      if (!aiMessage.content) {
        throw new Error("The AI model failed to return a response.");
      }
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Unknown error";
      setMessages((prev) => {
        const lastMsg = prev[prev.length - 1];
        if (lastMsg && lastMsg.role === "assistant" && !lastMsg.content) {
          return [
            ...prev.slice(0, -1),
            { ...lastMsg, content: "Sorry, I encountered an error: " + msg },
          ];
        }
        return prev;
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C2825] font-sans flex flex-col relative">
      <div className="flex-1 flex flex-col items-center justify-center w-full px-4 md:px-0">
        {messages.length === 0 && (
          <div className="w-full max-w-3xl flex flex-col items-center justify-center h-[70vh]">
            <h1
              className="text-3xl md:text-4xl font-semibold text-[#2C2825] mb-8 tracking-tight"
              style={{ fontFamily: "var(--font-poppins), serif" }}
            >
              Where should we begin?
            </h1>

            <form
              onSubmit={handleSubmit}
              className="w-full relative flex items-center bg-white rounded-full px-2 py-1 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 focus-within:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow"
            >
              {selectedImage && (
                <div className="absolute bottom-full mb-4 left-4 bg-white p-2 rounded-xl shadow-lg border border-gray-100">
                  <button
                    type="button"
                    onClick={() => setSelectedImage(null)}
                    className="absolute -top-2 -right-2 bg-gray-800 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs shadow-md"
                  >
                    <i className="bi bi-x"></i>
                  </button>
                  <img src={selectedImage} alt="Preview" className="h-20 object-contain rounded-md" />
                </div>
              )}
              <input type="file" ref={emptyFileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />
              <button
                type="button"
                onClick={() => emptyFileInputRef.current?.click()}
                className="text-gray-400 hover:text-gray-600 transition-colors w-10 h-10 flex items-center justify-center rounded-full shrink-0"
              >
                <i className="bi bi-plus-lg text-xl"></i>
              </button>

              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message Flyhii 2.0"
                className="flex-1 bg-transparent border-none focus:outline-none text-[#2C2825] text-[15px] py-2.5 px-2 placeholder-gray-400"
                disabled={isLoading}
              />

              {!input.trim() && !selectedImage ? (
                <button
                  type="button"
                  onClick={toggleRecording}
                  className={`transition-colors w-10 h-10 flex items-center justify-center rounded-full shrink-0 ${
                    isRecording ? "text-red-500 animate-pulse" : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  <i className={`bi ${isRecording ? "bi-record-circle-fill" : "bi-mic"} text-xl`}></i>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-[#2C2825] text-white w-8 h-8 flex items-center justify-center hover:opacity-80 transition-opacity shrink-0 mr-1"
                  style={{ borderRadius: "50%" }}
                >
                  <i className="bi bi-arrow-up text-lg"></i>
                </button>
              )}
            </form>
          </div>
        )}

        {messages.length > 0 && (
          <div className="w-full max-w-3xl flex-1 overflow-y-auto pb-40 px-4 space-y-8 pt-32">
            {messages.map((m, idx) => (
              <div key={m.id || idx} className={`flex w-full group relative ${m.role === "user" ? "justify-end" : "justify-start items-start"}`}>
                {m.role === "assistant" && (
                  <div className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center shrink-0 mr-4 bg-white shadow-sm mt-0.5">
                    <span className="text-sm">✨</span>
                  </div>
                )}

                <div className="flex flex-col max-w-[90%] relative">
                  <div
                    className={`leading-relaxed ${
                      m.role === "user"
                        ? "bg-[#F3EBE1] text-[#2C2825] rounded-3xl py-2 px-5 inline-block text-[15px]"
                        : "text-[#2C2825] text-[15px]"
                    }`}
                  >
                    {Array.isArray(m.content) ? (
                      <div className="flex flex-col gap-2">
                        {m.content.find((c) => c.type === "image") && (
                          <img src={m.content.find((c) => c.type === "image")?.image} alt="Uploaded" className="max-w-xs rounded-xl" />
                        )}
                        <span>{m.content.find((c) => c.type === "text")?.text}</span>
                      </div>
                    ) : (
                      m.content
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex w-full justify-start animate-pulse items-start">
                <div className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center shrink-0 mr-4 bg-white shadow-sm mt-0.5">
                  <span className="text-sm">✨</span>
                </div>
                <div className="flex flex-col justify-center">
                  <div className="bg-[#F3EBE1] rounded-full px-4 py-2.5 flex items-center gap-1.5 w-max">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {messages.length > 0 && (
        <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2] to-transparent pb-6 pt-10">
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            <form
              onSubmit={handleSubmit}
              className="w-full relative flex items-center bg-white rounded-full px-2 py-1 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 focus-within:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow"
            >
              {selectedImage && (
                <div className="absolute bottom-full mb-4 left-4 bg-white p-2 rounded-xl shadow-lg border border-gray-100">
                  <button
                    type="button"
                    onClick={() => setSelectedImage(null)}
                    className="absolute -top-2 -right-2 bg-gray-800 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs shadow-md"
                  >
                    <i className="bi bi-x"></i>
                  </button>
                  <img src={selectedImage} alt="Preview" className="h-20 object-contain rounded-md" />
                </div>
              )}
              <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-gray-400 hover:text-gray-600 transition-colors w-10 h-10 flex items-center justify-center rounded-full shrink-0"
              >
                <i className="bi bi-plus-lg text-xl"></i>
              </button>

              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message Flyhii 2.0"
                className="flex-1 bg-transparent border-none focus:outline-none text-[#2C2825] text-[15px] py-2.5 px-2 placeholder-gray-400"
                disabled={isLoading}
              />

              {!input.trim() && !selectedImage ? (
                <button
                  type="button"
                  onClick={toggleRecording}
                  className={`transition-colors w-10 h-10 flex items-center justify-center rounded-full shrink-0 ${
                    isRecording ? "text-red-500 animate-pulse" : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  <i className={`bi ${isRecording ? "bi-record-circle-fill" : "bi-mic"} text-xl`}></i>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-[#2C2825] text-white w-8 h-8 flex items-center justify-center hover:opacity-80 transition-opacity shrink-0 mr-1"
                  style={{ borderRadius: "50%" }}
                >
                  <i className="bi bi-arrow-up text-lg"></i>
                </button>
              )}
            </form>
            <div className="text-center mt-2 text-xs text-gray-500">
              Flyhii 2.0 can make mistakes. Check important info.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
