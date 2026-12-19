import { ArrowLeft } from "lucide-react";
import useChatStore from "../store/useChatStore";
import Avatar from "./Avatar";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();

  return (
    <header className="flex items-center justify-between border-b border-black/10 px-4 py-3 md:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={() => setSelectedUser(null)}
          className="grid size-9 shrink-0 place-items-center rounded-full text-[#606258] transition hover:bg-black/[.06] md:hidden"
          aria-label="Back to contacts"
        >
          <ArrowLeft size={18} />
        </button>
        <Avatar
          src={selectedUser.profilePicture}
          user={selectedUser}
          alt=""
          className="size-10 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0">
          <h2 className="truncate text-sm font-black">{selectedUser.fullName}</h2>
          <p className="app-muted mt-0.5 truncate text-xs">
            {selectedUser.userName ? `@${selectedUser.userName}` : selectedUser.headline || "Commune member"}
          </p>
        </div>
      </div>
    </header>
  );
};

export default ChatHeader;
