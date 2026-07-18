import React, { useState, useRef, useEffect } from 'react';
import Card from './Card';
import { SmartToy, Send, DeleteSweep } from '@mui/icons-material';

const AIChatbot = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am your AI assistant. How can I help?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef();

  // Scroll to bottom without moving the whole page
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const clearChat = () => {
    setMessages([{ role: 'assistant', content: 'Chat cleared. Need anything else?' }]);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;
      if (!apiKey) throw new Error('API Key missing');

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [...messages, userMessage],
          temperature: 0.7,
          max_tokens: 512
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || 'API Error');

      const aiMessage = { role: 'assistant', content: data.choices[0].message.content };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: 'assistant', content: `⚠️ Error: ${error.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card padding={0}>
      <div className="flex flex-col h-[300px]">
        {/* Header */}
        <div className="bg-blue-600 p-2 flex justify-between items-center text-white rounded-t-md">
          <div className="flex items-center gap-1.5">
            <SmartToy className="!text-sm" />
            <span className="font-bold text-xs">AI Assistant</span>
          </div>
          <DeleteSweep
            className="cursor-pointer !text-base opacity-80 hover:opacity-100"
            onClick={clearChat}
          />
        </div>

        {/* Chat Body */}
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50 scrollbar-thin scrollbar-thumb-gray-200"
        >
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[90%] p-2 rounded-lg text-[11px] shadow-sm leading-tight ${
                msg.role === 'user'
                ? 'bg-blue-600 text-white rounded-br-none'
                : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white p-2 rounded-lg text-[11px] border border-gray-100 text-gray-400 animate-pulse">
                Thinking...
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="p-2.5 bg-white border-t flex gap-1.5">
          <input
            type="text"
            placeholder="Ask..."
            className="flex-1 bg-gray-100 border-none rounded-full py-1.5 px-3 text-[11px] focus:ring-1 focus:ring-blue-500 outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`p-1.5 rounded-full ${!input.trim() || isLoading ? 'text-gray-300' : 'text-blue-600 hover:bg-blue-50'}`}
          >
            <Send className="!text-sm" />
          </button>
        </form>
      </div>
    </Card>
  );
};

export default AIChatbot;
