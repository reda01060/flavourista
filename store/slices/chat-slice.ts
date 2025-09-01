import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  isTyping?: boolean;
}

interface ChatState {
  messages: ChatMessage[];
  isOpen: boolean;
  isTyping: boolean;
  conversationId: string | null;
}

const initialState: ChatState = {
  messages: [
    {
      id: '1',
      type: 'bot',
      content: "Hi! I'm the Flavourista Bot. How can I help you today?",
      timestamp: new Date(),
    }
  ],
  isOpen: false,
  isTyping: false,
  conversationId: null,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    toggleChat: (state) => {
      state.isOpen = !state.isOpen;
    },
    closeChat: (state) => {
      state.isOpen = false;
    },
    openChat: (state) => {
      state.isOpen = true;
    },
    addMessage: (state, action: PayloadAction<Omit<ChatMessage, 'id' | 'timestamp'>>) => {
      const message: ChatMessage = {
        ...action.payload,
        id: Date.now().toString(),
        timestamp: new Date(),
      };
      state.messages.push(message);
    },
    setTyping: (state, action: PayloadAction<boolean>) => {
      state.isTyping = action.payload;
    },
    clearMessages: (state) => {
      state.messages = [initialState.messages[0]];
    },
    setConversationId: (state, action: PayloadAction<string>) => {
      state.conversationId = action.payload;
    },
  },
});

export const {
  toggleChat,
  closeChat,
  openChat,
  addMessage,
  setTyping,
  clearMessages,
  setConversationId,
} = chatSlice.actions;

export default chatSlice.reducer;