import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import ApiService from '../../services/api';

// Async thunks
export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async ({ message, sessionId }, { rejectWithValue }) => {
    try {
      const response = await ApiService.sendMessage(message, sessionId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const initializeData = createAsyncThunk(
  'chat/initializeData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await ApiService.initializeData();
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const healthCheck = createAsyncThunk(
  'chat/healthCheck',
  async (_, { rejectWithValue }) => {
    try {
      const response = await ApiService.healthCheck();
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  chats: [],
  currentChatId: null,
  isLoading: false,
  error: null,
  apiStatus: {
    isConnected: false,
    retrieverReady: false,
  },
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    createNewChat: (state) => {
      const newChat = {
        id: Date.now().toString(),
        title: 'New Chat',
        messages: [],
        lastMessage: '',
        createdAt: new Date().toISOString(),
      };
      state.chats.unshift(newChat);
      state.currentChatId = newChat.id;
    },
    selectChat: (state, action) => {
      state.currentChatId = action.payload;
    },
    deleteChat: (state, action) => {
      const chatId = action.payload;
      state.chats = state.chats.filter(chat => chat.id !== chatId);
      
      if (state.currentChatId === chatId) {
        state.currentChatId = state.chats.length > 0 ? state.chats[0].id : null;
      }
    },
    addUserMessage: (state, action) => {
      const { message, chatId } = action.payload;
      const chat = state.chats.find(c => c.id === chatId);
      
      if (chat) {
        const userMessage = {
          id: Date.now().toString(),
          content: message,
          isUser: true,
          timestamp: new Date().toISOString(),
        };
        
        chat.messages.push(userMessage);
        chat.lastMessage = message;
        
        if (chat.messages.length === 1) {
          chat.title = message.slice(0, 30) + '...';
        }
      }
    },
    addAIMessage: (state, action) => {
      const { message, chatId } = action.payload;
      const chat = state.chats.find(c => c.id === chatId);
      
      if (chat) {
        const aiMessage = {
          id: (Date.now() + 1).toString(),
          content: message,
          isUser: false,
          timestamp: new Date().toISOString(),
        };
        
        chat.messages.push(aiMessage);
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // sendMessage
      .addCase(sendMessage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.isLoading = false;
        const { message } = action.payload;
        
        if (state.currentChatId) {
          const aiMessage = {
            id: (Date.now() + 1).toString(),
            content: message,
            isUser: false,
            timestamp: new Date().toISOString(),
          };
          
          const chat = state.chats.find(c => c.id === state.currentChatId);
          if (chat) {
            chat.messages.push(aiMessage);
          }
        }
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to send message';
      })
      // healthCheck
      .addCase(healthCheck.fulfilled, (state, action) => {
        state.apiStatus = {
          isConnected: true,
          retrieverReady: action.payload.retrieverReady,
        };
      })
      .addCase(healthCheck.rejected, (state) => {
        state.apiStatus = {
          isConnected: false,
          retrieverReady: false,
        };
      });
  },
});

export const {
  createNewChat,
  selectChat,
  deleteChat,
  addUserMessage,
  addAIMessage,
  clearError,
} = chatSlice.actions;

export default chatSlice.reducer; 