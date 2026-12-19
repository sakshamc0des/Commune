import { useEffect, useRef, useState } from 'react';
import { AlertCircle, LoaderCircle, Send } from 'lucide-react';
import { useAuth } from '../context/AuthProvider';
import useChatStore from '../store/useChatStore';
import ChatHeader from './ChatHeader';
import ChatMessage from './ChatMessage';

const ChatContainer = () => {
  const { authUser } = useAuth();
  const {
    selectedUser,
    messages,
    fetchMessages,
    sendMessage,
    isMessagesLoading,
    isSending,
    error,
  } = useChatStore();
  const [draft, setDraft] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (selectedUser?._id) fetchMessages(selectedUser._id);
  }, [selectedUser?._id, fetchMessages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || isSending) return;
    if (await sendMessage(text)) setDraft('');
  };

  return (
    <section className="flex min-w-0 flex-1 flex-col bg-[#faf9f5]">
      <ChatHeader />
      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 md:px-6">
        {isMessagesLoading ? (
          <div className="app-muted flex h-full items-center justify-center gap-2 text-sm">
            <LoaderCircle size={17} className="animate-spin" />
            Loading conversation…
          </div>
        ) : messages.length ? (
          messages.map((message) => {
            const mine = message.senderId === authUser?._id || message.senderId?._id === authUser?._id;
            return (
              <ChatMessage
                key={message._id}
                mine={mine}
                user={mine ? 'You' : selectedUser.fullName}
                avatar={mine ? authUser?.profilePicture : selectedUser.profilePicture}
                avatarIdentity={mine ? authUser : selectedUser}
                message={message.text}
                image={message.image}
                time={message.createdAt}
              />
            );
          })
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="grid size-12 place-items-center rounded-2xl bg-[#efede5] text-[#606258]">
              <Send size={20} />
            </div>
            <p className="mt-4 text-sm font-bold">Say hello to {selectedUser.fullName}</p>
            <p className="app-muted mt-1 text-xs">This is the start of your conversation.</p>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      {error && (
        <div role="alert" className="mx-4 mb-3 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 md:mx-6">
          <AlertCircle size={15} className="shrink-0" />
          <span>Couldn&apos;t load or send the message. Please try again.</span>
          <button type="button" onClick={() => fetchMessages(selectedUser._id)} className="ml-auto font-bold underline">
            Retry
          </button>
        </div>
      )}
      <form onSubmit={handleSubmit} className="border-t border-black/10 p-3 md:px-6 md:py-4">
        <div className="flex items-center gap-2 rounded-2xl border border-black/10 bg-white p-1.5 pl-4 shadow-sm focus-within:border-[#2457ff] focus-within:ring-4 focus-within:ring-[#2457ff]/10">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={`Message ${selectedUser.fullName}`}
            aria-label={`Message ${selectedUser.fullName}`}
            className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none"
          />
          <button
            type="submit"
            disabled={!draft.trim() || isSending}
            aria-label="Send message"
            className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#171915] text-white transition hover:bg-[#2457ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2457ff] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isSending ? <LoaderCircle size={17} className="animate-spin" /> : <Send size={17} />}
          </button>
        </div>
      </form>
    </section>
  );
};

export default ChatContainer;
