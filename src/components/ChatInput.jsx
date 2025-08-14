import React, { useState, useRef, useCallback } from 'react';

const ChatInput = ({ onSendMessage, isLoading = false }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message.trim());
      setMessage('');
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  }, [message, isLoading, onSendMessage]);

  const handleKeyPress = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }, [handleSubmit]);

  const handleInputChange = useCallback((e) => {
    const value = e.target.value;
    setMessage(value);
    
    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, []);

  return (
    <div className="border-t p-4 backdrop-blur-sm"
         style={{
           backgroundColor: 'var(--bg-primary)',
           borderColor: 'var(--border-color)'
         }}>
      <div className="max-w-4xl mx-auto">
        <form onSubmit={handleSubmit} className="relative">
          <div className="relative">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              disabled={isLoading}
              className="w-full px-4 py-3 pr-12 border rounded-2xl resize-none min-h-[44px] max-h-32 
                       transition-all duration-200 shadow-sm hover:shadow-md focus:shadow-lg
                       focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
                minHeight: '44px'
              }}
              rows="1"
            />
            
            <button
              type="submit"
              disabled={!message.trim() || isLoading}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-xl
                       bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg
                       hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 
                       disabled:cursor-not-allowed transition-all duration-200 hover:scale-105
                       active:scale-95"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              )}
            </button>
          </div>
          
          <div className="mt-2 flex items-center justify-between text-xs"
               style={{ color: 'var(--text-secondary)' }}>
            <span className="text-purple-500">{message.length}/4000</span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatInput; 