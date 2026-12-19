import Avatar from "./Avatar";

const ChatMessage = ({ user, time, message, avatar, avatarIdentity, image, mine }) => {
  const formattedTime = time
    ? new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date(time))
    : '';
  return (
    <div className={`flex items-end gap-2 ${mine ? 'justify-end' : 'justify-start'}`}>
      {!mine && <Avatar alt="" src={avatar} user={avatarIdentity} className="size-8 rounded-full object-cover" />}
      <div className={`max-w-[82%] sm:max-w-[70%] ${mine ? 'text-right' : 'text-left'}`}>
        <div className="app-muted mb-1 flex items-center gap-2 px-1 text-[11px]">
          {!mine && <span className="font-bold">{user}</span>}
          <time>{formattedTime}</time>
        </div>
        <div className={`overflow-hidden rounded-2xl px-3.5 py-2.5 text-left text-sm leading-6 ${
          mine
            ? 'rounded-br-md bg-[#171915] text-white'
            : 'rounded-bl-md border border-black/[.06] bg-white text-[#171915]'
        }`}>
          {image && <img src={image} alt="" className="mb-2 max-h-64 max-w-full rounded-lg object-cover" />}
          {message && <p className="whitespace-pre-wrap break-words">{message}</p>}
        </div>
      </div>
      {mine && <Avatar alt="" src={avatar} user={avatarIdentity} className="size-8 rounded-full object-cover" />}
    </div>
  );
};

export default ChatMessage;
