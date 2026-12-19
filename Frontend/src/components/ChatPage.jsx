import { useEffect } from 'react';
import useChatStore from "../store/useChatStore";
import { socket } from '../context/AuthProvider';
import UserList from "../components/UserList";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";

const ChatPage = () => {
  const { selectedUser } = useChatStore();

  useEffect(() => {
    const handleNewMessage = (message) => {
      const senderId = message.senderId?._id || message.senderId;
      const selectedUserId = useChatStore.getState().selectedUser?._id;
      if (!selectedUserId || String(senderId) !== String(selectedUserId)) return;

      useChatStore.setState((state) => {
        if (state.messages.some(({ _id }) => _id === message._id)) return state;
        return { messages: [...state.messages, message] };
      });
    };

    socket.on('newMessage', handleNewMessage);
    return () => socket.off('newMessage', handleNewMessage);
  }, []);

  return (
    <main className="h-[calc(100vh-56px)] bg-[#f4f1ea] p-3 md:h-screen md:p-6">
      <div className="mx-auto h-full w-full max-w-[1380px] overflow-hidden rounded-2xl border border-black/10 bg-[#faf9f5] shadow-[0_10px_40px_rgba(24,25,21,.06)]">
        <div className="flex h-full overflow-hidden">
          <UserList />
          {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
        </div>
      </div>
    </main>
  );
};

export default ChatPage;
