import React, { useEffect, useRef, useCallback, useMemo, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { 
  createNewChat, 
  selectChat, 
  deleteChat, 
  addUserMessage,
  sendMessage,
  healthCheck
} from '../store/slices/chatSlice';
import { toggleSidebar, setSidebarOpen } from '../store/slices/uiSlice';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import ChatHeader from './ChatHeader';
import Sidebar from './Sidebar';
import { getSessions, getSessionMessages, createSession, deleteSession } from '../services/api';

const Chat = () => {
  const dispatch = useAppDispatch();
  const { chats, currentChatId, isLoading, error, apiStatus } = useAppSelector(state => state.chat);
  const { isSidebarOpen } = useAppSelector(state => state.ui);
  
  const messagesEndRef = useRef(null);
  const [sessions, setSessions] = useState([]);
  const [currentSession, setCurrentSession] = useState(null);
  const [sessionMessages, setSessionMessages] = useState([]);

  // Memoized current chat
  const currentChat = useMemo(() => 
    chats.find(chat => chat.id === currentChatId), 
    [chats, currentChatId]
  );

  // Auto-scroll to bottom when new messages are added
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [sessionMessages, scrollToBottom]);

  // Fetch sessions on mount
  useEffect(() => {
    fetchSessions();
  }, []);

  // Fetch messages when session changes
  useEffect(() => {
    if (currentSession) {
      fetchSessionMessages(currentSession._id);
    }
  }, [currentSession]);

  const fetchSessions = async () => {
    try {
      const data = await getSessions();
      setSessions(data);
      if (data.length > 0 && !currentSession) {
        setCurrentSession(data[0]);
      }
    } catch (err) {
      console.error('Failed to fetch sessions:', err);
    }
  };

  const fetchSessionMessages = async (sessionId) => {
    try {
      const data = await getSessionMessages(sessionId);
      setSessionMessages(data);
    } catch (err) {
      console.error('Failed to fetch session messages:', err);
    }
  };

  // Handle body scroll lock when sidebar is open on mobile
  useEffect(() => {
    if (isSidebarOpen && window.innerWidth < 1024) {
      document.body.classList.add('sidebar-open');
    } else {
      document.body.classList.remove('sidebar-open');
    }

    return () => {
      document.body.classList.remove('sidebar-open');
    };
  }, [isSidebarOpen]);

  // Health check on component mount
  useEffect(() => {
    dispatch(healthCheck());
  }, [dispatch]);

  // Create new chat session
  const handleNewChat = useCallback(async () => {
    try {
      const newSession = await createSession();
      setSessions(prev => [newSession, ...prev]);
      setCurrentSession(newSession);
      setSessionMessages([]);
    } catch (err) {
      console.error('Failed to create new session:', err);
    }
  }, []);

  // Select chat session
  const handleSelectChat = useCallback((sessionId) => {
    const session = sessions.find(s => s._id === sessionId);
    if (session) {
      setCurrentSession(session);
    }
    // Close sidebar on mobile when selecting a chat
    if (window.innerWidth < 1024) {
      dispatch(setSidebarOpen(false));
    }
  }, [sessions, dispatch]);

  // Delete chat session
  const handleDeleteChat = useCallback(async (sessionId) => {
    try {
      await deleteSession(sessionId);
      // Refresh sessions list
      await fetchSessions();
      // If current session was deleted, select first available session
      if (currentSession && currentSession._id === sessionId) {
        const updatedSessions = sessions.filter(s => s._id !== sessionId);
        setCurrentSession(updatedSessions.length > 0 ? updatedSessions[0] : null);
        setSessionMessages([]);
      }
    } catch (err) {
      console.error('Failed to delete session:', err);
    }
  }, [currentSession, sessions]);

  // Send message
  const handleSendMessage = useCallback(async (message) => {
    try {
      const sessionId = currentSession?._id;
      await dispatch(sendMessage({ message, sessionId }));
      // Refresh sessions and messages
      await fetchSessions();
      if (sessionId) {
        await fetchSessionMessages(sessionId);
      }
    } catch (err) {
      console.error('Failed to send message:', err);
    }
  }, [currentSession, dispatch]);

  // Toggle sidebar
  const handleToggleSidebar = useCallback(() => {
    dispatch(toggleSidebar());
  }, [dispatch]);

  // Memoized welcome screen
  const WelcomeScreen = useMemo(() => (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <div className="w-20 h-20 bg-gradient-to-br from-purple-500 via-purple-600 to-pink-500 rounded-full flex items-center justify-center mb-6 shadow-lg">
        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </div>
      <h1 className="text-3xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
        Welcome to AI Chat
      </h1>
      <p className="mb-8 max-w-md text-lg" style={{ color: 'var(--text-secondary)' }}>
        Start a new conversation and experience the power of AI. Ask me anything!
      </p>
      <button
        onClick={handleNewChat}
        className="px-8 py-4 bg-gradient-to-br from-purple-500 via-purple-600 to-pink-500 text-white rounded-xl 
                 hover:from-purple-600 hover:via-purple-700 hover:to-pink-600 transition-all duration-200 
                 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
      >
        Start New Chat
      </button>
    </div>
  ), [handleNewChat]);

  // Memoized empty chat screen
  const EmptyChatScreen = useMemo(() => (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 via-purple-600 to-pink-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </div>
      <h2 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
        Start your conversation
      </h2>
      <p style={{ color: 'var(--text-secondary)' }}>
        Type your first message below to begin chatting with AI.
      </p>
    </div>
  ), []);

  return (
    <div className="flex h-screen overflow-hidden"
         style={{ backgroundColor: 'var(--bg-secondary)' }}>
      {/* Sidebar */}
      <Sidebar
        sessions={sessions}
        currentSessionId={currentSession?._id}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteChat}
        isOpen={isSidebarOpen}
      />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <ChatHeader
          currentSession={currentSession}
          onToggleSidebar={handleToggleSidebar}
          isSidebarOpen={isSidebarOpen}
          onNewChat={handleNewChat}
        />

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4"
             style={{ backgroundColor: 'var(--bg-tertiary)' }}>
          <div className="max-w-4xl mx-auto">
            {!currentSession ? (
              WelcomeScreen
            ) : sessionMessages.length === 0 ? (
              EmptyChatScreen
            ) : (
              // Messages
              <div className="space-y-4">
                {sessionMessages.map((msg) => (
                  <ChatMessage
                    key={msg._id}
                    message={msg.message}
                    isUser={msg.isUser}
                    timestamp={msg.createdAt}
                  />
                ))}
                
                {/* Loading indicator */}
                {isLoading && (
                  <div className="flex justify-start mb-4 animate-fade-in">
                    <div className="flex max-w-[85%] lg:max-w-[75%] flex-row items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-500 text-white shadow-sm">
                        AI
                      </div>
                      <div className="rounded-2xl px-4 py-3 shadow-lg border"
                           style={{
                             backgroundColor: 'var(--bg-primary)',
                             borderColor: 'var(--border-color)'
                           }}>
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 rounded-full animate-bounce"
                               style={{ backgroundColor: 'var(--text-secondary)' }}></div>
                          <div className="w-2 h-2 rounded-full animate-bounce" 
                               style={{ 
                                 backgroundColor: 'var(--text-secondary)',
                                 animationDelay: '0.1s' 
                               }}></div>
                          <div className="w-2 h-2 rounded-full animate-bounce" 
                               style={{ 
                                 backgroundColor: 'var(--text-secondary)',
                                 animationDelay: '0.2s' 
                               }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>

        {/* Input Area */}
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>

      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-20 lg:hidden backdrop-blur-sm"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
          onClick={handleToggleSidebar}
        />
      )}
    </div>
  );
};

export default Chat; 