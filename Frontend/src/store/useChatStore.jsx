import { create } from 'zustand';
import { axiosInstance } from '../axios';

const useChatStore = create((set, get) => ({
  // State
  messages: [],
  users: [],
  selectedUser: null,
  isUsersLoading: false,
  isMessagesLoading: false,
  isSending: false,
  error: null,

  // Actions
  getUsers: async () => {
    set({ isUsersLoading: true, error: null });
    try {
      const { data } = await axiosInstance.get('/messages/users');
      set({ users: data, isUsersLoading: false });
    } catch (error) {
      set({
        error: error.response?.data?.message || error.message,
        isUsersLoading: false,
      });
    }
  },

  setSelectedUser: (user) => set({ selectedUser: user, messages: [], error: null }),

  fetchMessages: async (userId) => {
    set({ isMessagesLoading: true, error: null });
    try {
      const { data } = await axiosInstance.get(`/messages/${userId}`);
      if (get().selectedUser?._id === userId) {
        set({ messages: data, isMessagesLoading: false });
      }
    } catch (error) {
      set({
        error: error.response?.data?.message || error.message,
        isMessagesLoading: false,
      });
    }
  },

  sendMessage: async (message) => {
    const { selectedUser } = get();
    if (!selectedUser) return false;
    set({ isSending: true, error: null });
    try {
      const { data } = await axiosInstance.post(`/messages/send/${selectedUser._id}`, {
        text: message,
      });
      set((state) => ({
        messages: state.selectedUser?._id === selectedUser._id
          ? [...state.messages, data]
          : state.messages,
        isSending: false,
      }));
      return true;
    } catch (error) {
      set({
        error: error.response?.data?.message || error.message,
        isSending: false,
      });
      return false;
    }
  },
}));

export default useChatStore;
