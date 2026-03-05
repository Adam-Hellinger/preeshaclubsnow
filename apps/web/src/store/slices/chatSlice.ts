import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  avatar?: string;
}

interface Message {
  id: string;
  content: string;
  sender: User;
  createdAt: string;
}

interface ChatRoom {
  id: string;
  name: string;
  type: 'CLUB' | 'DIRECT' | 'GROUP';
  participants: User[];
  lastMessage?: Message;
}

interface ChatState {
  chatRooms: ChatRoom[];
  activeChatRoom: ChatRoom | null;
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ChatState = {
  chatRooms: [],
  activeChatRoom: null,
  messages: [],
  isLoading: false,
  error: null,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setChatRooms: (state, action: PayloadAction<ChatRoom[]>) => {
      state.chatRooms = action.payload;
      state.isLoading = false;
    },
    setActiveChatRoom: (state, action: PayloadAction<ChatRoom | null>) => {
      state.activeChatRoom = action.payload;
      state.messages = [];
    },
    setMessages: (state, action: PayloadAction<Message[]>) => {
      state.messages = action.payload;
    },
    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload);
      // Update last message in chat room
      const roomIndex = state.chatRooms.findIndex(
        (r) => r.id === state.activeChatRoom?.id
      );
      if (roomIndex !== -1) {
        state.chatRooms[roomIndex].lastMessage = action.payload;
      }
    },
    prependMessages: (state, action: PayloadAction<Message[]>) => {
      state.messages = [...action.payload, ...state.messages];
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    addChatRoom: (state, action: PayloadAction<ChatRoom>) => {
      state.chatRooms.unshift(action.payload);
    },
    updateChatRoom: (state, action: PayloadAction<ChatRoom>) => {
      const index = state.chatRooms.findIndex((r) => r.id === action.payload.id);
      if (index !== -1) {
        state.chatRooms[index] = action.payload;
      }
      if (state.activeChatRoom?.id === action.payload.id) {
        state.activeChatRoom = action.payload;
      }
    },
    clearChat: (state) => {
      state.activeChatRoom = null;
      state.messages = [];
    },
  },
});

export const {
  setChatRooms,
  setActiveChatRoom,
  setMessages,
  addMessage,
  prependMessages,
  setLoading,
  setError,
  addChatRoom,
  updateChatRoom,
  clearChat,
} = chatSlice.actions;

export default chatSlice.reducer;
