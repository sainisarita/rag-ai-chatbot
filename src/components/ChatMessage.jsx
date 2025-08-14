import React, { memo } from 'react';

const ChatMessage = memo(({ message, isUser, timestamp }) => {
  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 px-2 animate-fade-in`}>
      <div className={`flex max-w-[85%] lg:max-w-[75%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start gap-3 group`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shadow-sm ${
          isUser 
            ? 'bg-gradient-to-br from-purple-500 via-purple-600 to-pink-500 text-white ring-2' 
            : 'bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-500 text-white ring-2'
        }`}
        style={{
          borderColor: isUser ? 'rgba(139, 92, 246, 0.2)' : 'rgba(59, 130, 246, 0.2)'
        }}>
          {isUser ? 'U' : 'AI'}
        </div>
        
        {/* Message Content */}
        <div className={`relative rounded-2xl px-4 py-3 shadow-sm transition-all duration-200 ${
          isUser 
            ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25' 
            : 'shadow-lg border'
        }`}
        style={{
          backgroundColor: isUser ? 'transparent' : 'var(--bg-primary)',
          borderColor: isUser ? 'transparent' : 'var(--border-color)',
          color: isUser ? 'white' : 'var(--text-primary)'
        }}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
            {message}
          </p>
          
          {/* Timestamp */}
          {timestamp && (
            <div className={`text-xs mt-2 opacity-70`}
                 style={{
                   color: isUser ? 'rgba(255, 255, 255, 0.8)' : 'var(--text-secondary)'
                 }}>
              {formatTime(timestamp)}
            </div>
          )}
          
          {/* Message Actions */}
          <div className={`absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200`}
               style={{
                 color: isUser ? 'rgba(255, 255, 255, 0.8)' : 'var(--text-secondary)'
               }}>
            <button className="p-1 rounded transition-colors"
                    style={{
                      backgroundColor: isUser ? 'rgba(0, 0, 0, 0.1)' : 'rgba(0, 0, 0, 0.05)'
                    }}>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

ChatMessage.displayName = 'ChatMessage';

export default ChatMessage; 