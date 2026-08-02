"use client";

import { useEffect, useRef, useState } from 'react';

export default function FlyhiiAIChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const fileInputRef = useRef(null);
  const emptyFileInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      
      rec.onresult = (event) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            currentTranscript += event.results[i][0].transcript;
          }
        }
        if (currentTranscript) {
          setInput((prev) => prev + (prev ? ' ' : '') + currentTranscript);
        }
      };

      rec.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsRecording(false);
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      setRecognition(rec);
    }
  }, []);

  const toggleRecording = () => {
    if (!recognition) return alert('Speech recognition is not supported in this browser.');
    if (isRecording) {
      recognition.stop();
      setIsRecording(false);
    } else {
      recognition.start();
      setIsRecording(true);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if ((!input.trim() && !selectedImage) || isLoading) return;
    
    let messageContent = input;
    if (selectedImage) {
      messageContent = [
        { type: 'text', text: input || 'Describe this image' },
        { type: 'image', image: selectedImage }
      ];
    }

    const userMessage = { id: Date.now().toString(), role: 'user', content: messageContent };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setSelectedImage(null);
    if (isRecording && recognition) {
      recognition.stop();
    }
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok) throw new Error('Network response was not ok');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let aiMessage = { id: (Date.now() + 1).toString(), role: 'assistant', content: '' };
      
      setMessages((prev) => [...prev, aiMessage]);

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          aiMessage.content += chunk;
          setMessages((prev) => [...prev.slice(0, -1), { ...aiMessage }]);
        }
      }

      if (!aiMessage.content) {
        throw new Error("The AI model failed to return a response. This could be due to billing limits or model availability.");
      }
    } catch (error) {
      console.error("Chat error:", error);
      // If the message is completely empty (failed immediately), show the error to the user
      setMessages((prev) => {
        const lastMsg = prev[prev.length - 1];
        if (lastMsg && lastMsg.role === 'assistant' && !lastMsg.content) {
          return [
            ...prev.slice(0, -1),
            { ...lastMsg, content: "Sorry, I encountered an error: " + (error.message || "Unknown error") }
          ];
        }
        return prev;
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C2825] font-sans flex flex-col relative">
      
      {/* Top Navigation Spacer / Header Removed as requested */}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center w-full px-4 md:px-0">
        
        {/* Empty State */}
        {messages.length === 0 && (
          <div className="w-full max-w-3xl flex flex-col items-center justify-center h-[70vh]">
            <h1 className="text-3xl md:text-4xl font-semibold text-[#2C2825] mb-8 tracking-tight" style={{ fontFamily: "var(--font-poppins), serif" }}>
              Where should we begin?
            </h1>
            
            {/* Empty State Input Form */}
            <form 
              onSubmit={handleSubmit}
              className="w-full relative flex items-center bg-white rounded-full px-2 py-1 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 focus-within:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow"
            >
              {selectedImage && (
                <div className="absolute bottom-full mb-4 left-4 bg-white p-2 rounded-xl shadow-lg border border-gray-100 relative">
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
              <button type="button" onClick={() => emptyFileInputRef.current?.click()} className="text-gray-400 hover:text-gray-600 transition-colors w-10 h-10 flex items-center justify-center rounded-full shrink-0">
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
                <button type="button" onClick={toggleRecording} className={`transition-colors w-10 h-10 flex items-center justify-center rounded-full shrink-0 ${isRecording ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-gray-600'}`}>
                  <i className={`bi ${isRecording ? 'bi-record-circle-fill' : 'bi-mic'} text-xl`}></i>
                </button>
              ) : (
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="bg-[#2C2825] text-white w-8 h-8 flex items-center justify-center hover:opacity-80 transition-opacity shrink-0 mr-1"
                  style={{ borderRadius: '50%' }}
                >
                  <i className="bi bi-arrow-up text-lg" style={{ strokeWidth: '1px' }}></i>
                </button>
              )}
            </form>
          </div>
        )}

        {/* Chat Messages Area */}
        {messages.length > 0 && (
          <div className="w-full max-w-3xl flex-1 overflow-y-auto pb-40 px-4 space-y-8 pt-32">
            {messages.map((m, idx) => (
              <div key={m.id || idx} className={`flex w-full group relative ${m.role === 'user' ? 'justify-end' : 'justify-start items-start'}`}>
                
                {/* AI Avatar */}
                {m.role === 'assistant' && (
                  <div className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center shrink-0 mr-4 bg-white shadow-sm mt-0.5">
                    <span className="text-sm">✨</span>
                  </div>
                )}

                {/* Message Content */}
                <div className="flex flex-col max-w-[90%] relative">
                  <div 
                    className={`leading-relaxed ${
                      m.role === 'user' 
                        ? 'bg-[#F3EBE1] text-[#2C2825] rounded-3xl py-2 px-5 inline-block text-[15px]' 
                        : 'text-[#2C2825] text-[15px]'
                    }`}
                  >
                    {Array.isArray(m.content) ? (
                      <div className="flex flex-col gap-2">
                        {m.content.find(c => c.type === 'image') && (
                          <img src={m.content.find(c => c.type === 'image').image} alt="Uploaded" className="max-w-xs rounded-xl" />
                        )}
                        <span>{m.content.find(c => c.type === 'text')?.text}</span>
                      </div>
                    ) : (
                      m.content
                    )}
                  </div>

                  {/* AI Action Buttons */}
                  {m.role === 'assistant' && (
                    <div className="absolute top-full left-2 mt-1 flex items-center gap-1 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white hover:shadow-sm hover:text-gray-600 transition-all bg-[#FAF7F2]">
                        <i className="bi bi-volume-up text-sm"></i>
                      </button>
                      <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white hover:shadow-sm hover:text-gray-600 transition-all bg-[#FAF7F2]">
                        <i className="bi bi-clipboard text-sm"></i>
                      </button>
                      <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white hover:shadow-sm hover:text-gray-600 transition-all bg-[#FAF7F2]">
                        <i className="bi bi-arrow-clockwise text-sm"></i>
                      </button>
                      <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white hover:shadow-sm hover:text-gray-600 transition-all bg-[#FAF7F2]">
                        <i className="bi bi-hand-thumbs-down text-sm"></i>
                      </button>
                    </div>
                  )}

                  {/* User Action Buttons */}
                  {m.role === 'user' && (
                    <div className="absolute top-full right-2 mt-1 flex items-center gap-1 text-gray-400 justify-end opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white hover:shadow-sm hover:text-gray-600 transition-all bg-[#FAF7F2]">
                        <i className="bi bi-clipboard text-sm"></i>
                      </button>
                      <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white hover:shadow-sm hover:text-gray-600 transition-all bg-[#FAF7F2]">
                        <i className="bi bi-pencil-square text-sm"></i>
                      </button>
                    </div>
                  )}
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
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Floating Bottom Input Area (Visible only when chat has started) */}
      {messages.length > 0 && (
        <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2] to-transparent pb-6 pt-10">
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            <form 
              onSubmit={handleSubmit}
              className="w-full relative flex items-center bg-white rounded-full px-2 py-1 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 focus-within:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow"
            >
              {selectedImage && (
                <div className="absolute bottom-full mb-4 left-4 bg-white p-2 rounded-xl shadow-lg border border-gray-100 relative">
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
              <button type="button" onClick={() => fileInputRef.current?.click()} className="text-gray-400 hover:text-gray-600 transition-colors w-10 h-10 flex items-center justify-center rounded-full shrink-0">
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
                <button type="button" onClick={toggleRecording} className={`transition-colors w-10 h-10 flex items-center justify-center rounded-full shrink-0 ${isRecording ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-gray-600'}`}>
                  <i className={`bi ${isRecording ? 'bi-record-circle-fill' : 'bi-mic'} text-xl`}></i>
                </button>
              ) : (
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="bg-[#2C2825] text-white w-8 h-8 flex items-center justify-center hover:opacity-80 transition-opacity shrink-0 mr-1"
                  style={{ borderRadius: '50%' }}
                >
                  <i className="bi bi-arrow-up text-lg" style={{ strokeWidth: '1px' }}></i>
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
