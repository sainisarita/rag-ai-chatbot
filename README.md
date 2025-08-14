# Modern AI Chat UI

A beautiful, modern ChatGPT-like chat interface built with React and Tailwind CSS. Features multiple chat sessions, dark mode support, and responsive design.

## Features

- 🎨 **Modern UI Design** - Clean, professional interface with smooth animations
- 🌙 **Dark Mode Support** - Toggle between light and dark themes
- 💬 **Multiple Chat Sessions** - Create, switch between, and delete chat conversations
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- ⚡ **Real-time Interactions** - Smooth message animations and loading states
- 🔄 **Auto-scroll** - Automatically scrolls to new messages
- 🎯 **Reusable Components** - Modular component architecture for easy customization

## Components

### Core Components

- **`Chat.jsx`** - Main chat container that orchestrates all other components
- **`ChatMessage.jsx`** - Individual message bubble component
- **`ChatInput.jsx`** - Message input with send button and keyboard shortcuts
- **`ChatHeader.jsx`** - Header with chat title and action buttons
- **`Sidebar.jsx`** - Chat history sidebar with new chat and delete functionality
- **`DarkModeToggle.jsx`** - Theme switcher with local storage persistence

### Component Features

#### ChatMessage
- Different styles for user and AI messages
- Gradient avatars for visual distinction
- Responsive message bubbles
- Support for multi-line text

#### ChatInput
- Auto-resizing textarea
- Enter to send, Shift+Enter for new line
- Loading state with spinner
- Disabled state when processing

#### Sidebar
- Chat history list
- New chat button
- Delete chat functionality
- Responsive design with mobile overlay

#### DarkModeToggle
- Smooth theme transitions
- Local storage persistence
- System preference detection
- Accessible button design

## Color Theme

The application uses a modern purple-to-pink gradient theme:

- **Primary Gradient**: `from-purple-500 to-pink-500`
- **Hover States**: `from-purple-600 to-pink-600`
- **Light Mode**: Clean whites and grays
- **Dark Mode**: Deep grays with proper contrast

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the local development URL.

## Usage

### Creating a New Chat
- Click the "New Chat" button in the sidebar or header
- Or simply start typing in the input field

### Switching Between Chats
- Click on any chat in the sidebar to switch to it
- The current chat is highlighted with the gradient background

### Deleting Chats
- Hover over a chat in the sidebar
- Click the trash icon that appears

### Toggling Dark Mode
- Click the sun/moon icon in the header
- Your preference is automatically saved

### Sending Messages
- Type your message in the input field
- Press Enter to send
- Press Shift+Enter for a new line

## Customization

### Adding Real AI Integration
Replace the `generateAIResponse` function in `Chat.jsx` with your actual AI API call:

```javascript
const handleSendMessage = async (message) => {
  // ... existing code ...
  
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    
    const data = await response.json();
    const aiMessage = {
      id: (Date.now() + 1).toString(),
      content: data.response,
      isUser: false,
      timestamp: new Date().toISOString()
    };
    
    // Update chat with AI response
    setChats(prev => prev.map(chat => {
      if (chat.id === currentChatId) {
        return {
          ...chat,
          messages: [...chat.messages, aiMessage]
        };
      }
      return chat;
    }));
  } catch (error) {
    console.error('Error sending message:', error);
  } finally {
    setIsLoading(false);
  }
};
```

### Styling Customization
All components use Tailwind CSS classes and can be easily customized by modifying the className props.

### Adding New Features
The modular component structure makes it easy to add new features:
- Add new components to the `components/` directory
- Import and use them in the main `Chat.jsx` component
- Follow the existing patterns for props and state management

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Dependencies

- React 19.1.0
- Tailwind CSS 4.1.11
- Vite 7.0.4

## License

MIT License - feel free to use this in your own projects!
