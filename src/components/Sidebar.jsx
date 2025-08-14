import React, { memo } from 'react';

const Sidebar = memo(({ 
  sessions, 
  currentSessionId, 
  onNewChat, 
  onSelectChat, 
  onDeleteChat,
  isOpen = true 
}) => {
  return (
    <div className={`fixed lg:relative z-30 border-r w-80 h-screen flex flex-col transition-all duration-300 transform ${
                      isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
                    }`}
         style={{
           backgroundColor: 'var(--bg-secondary)',
           borderColor: 'var(--border-color)'
         }}>
      
      {/* Header */}
      <div className="p-4 border-b"
           style={{
             backgroundColor: 'var(--bg-primary)',
             borderColor: 'var(--border-color)'
           }}>
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-br 
                   from-purple-500 via-purple-600 to-pink-500 text-white rounded-xl hover:from-purple-600 
                   hover:via-purple-700 hover:to-pink-600 transition-all duration-200 font-medium
                   shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Chat
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto p-2"
           style={{ backgroundColor: 'var(--bg-secondary)' }}>
        {sessions.length === 0 ? (
          <div className="text-center py-8" style={{ color: 'var(--text-secondary)' }}>
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center"
                 style={{ 
                   background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)'
                 }}>
              <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <p className="text-sm font-medium">No chats yet</p>
            <p className="text-xs mt-1 opacity-75">Start a new conversation</p>
          </div>
        ) : (
          <div className="space-y-1">
            {sessions.map((session, index) => (
              <div
                key={session._id}
                className={`group relative flex items-center gap-3 p-3 rounded-xl cursor-pointer 
                          transition-all duration-200 transform hover:scale-[1.02]`}
                style={{
                  backgroundColor: currentSessionId === session._id 
                    ? 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)'
                    : 'transparent',
                  color: currentSessionId === session._id ? 'white' : '#374151',
                  animationDelay: `${index * 50}ms`
                }}
                onClick={() => onSelectChat(session._id)}
                onMouseEnter={(e) => {
                  if (currentSessionId !== session._id) {
                    e.currentTarget.style.backgroundColor = 'var(--bg-primary)';
                    e.currentTarget.style.boxShadow = '0 2px 8px var(--shadow-color)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (currentSessionId !== session._id) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.boxShadow = 'none';
                  }
                }}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentSessionId === session._id
                    ? 'bg-white/20 text-white'
                    : 'bg-gradient-to-br from-purple-100 to-pink-100 text-purple-600'
                }`}
                style={{
                  background: currentSessionId === session._id 
                    ? 'rgba(255, 255, 255, 0.2)'
                    : 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                  color: currentSessionId === session._id ? 'white' : '#8b5cf6'
                }}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate" style={{ 
                    color: currentSessionId === session._id ? 'white' : '#374151',
                    fontWeight: '600'
                  }}>
                    {session.title || 'New Chat'}
                  </p>
                  <p className="text-xs truncate" style={{ 
                    color: currentSessionId === session._id ? 'rgba(255, 255, 255, 0.8)' : '#6b7280',
                    opacity: currentSessionId === session._id ? 0.8 : 1
                  }}>
                    {session.lastMessage || 'No messages yet'}
                  </p>
                </div>

                {/* Delete Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteChat(session._id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg transition-all duration-200 transform hover:scale-110"
                  style={{
                    color: currentSessionId === session._id ? 'rgba(255, 255, 255, 0.8)' : '#6b7280',
                    backgroundColor: currentSessionId === session._id ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = currentSessionId === session._id 
                      ? 'rgba(255, 255, 255, 0.2)' 
                      : 'rgba(0, 0, 0, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = currentSessionId === session._id 
                      ? 'rgba(255, 255, 255, 0.1)' 
                      : 'rgba(0, 0, 0, 0.05)';
                  }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t"
           style={{
             backgroundColor: 'var(--bg-primary)',
             borderColor: 'var(--border-color)'
           }}>
        <div className="text-center">
          <div className="text-xs mb-2" style={{ color: 'var(--text-secondary)' }}>
            Powered by AI Chat
          </div>
          <div className="flex items-center justify-center gap-1 text-xs"
               style={{ color: 'var(--text-secondary)' }}>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Online</span>
          </div>
        </div>
      </div>
    </div>
  );
});

Sidebar.displayName = 'Sidebar';

export default Sidebar; 