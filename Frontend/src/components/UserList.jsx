import { useEffect } from "react";
import useChatStore from "../store/useChatStore";
import SidebarSkeleton from "./skeletons/SidebarSkeleton";
import { Users } from "lucide-react";
import Avatar from "./Avatar";

const UserList = () => {
  const { getUsers, users = [], selectedUser, setSelectedUser, isUsersLoading, error } = useChatStore();

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  if (isUsersLoading) return <SidebarSkeleton />;

  return (
    <aside className="app-sidebar flex h-full w-[76px] shrink-0 flex-col border-r md:w-64">
      <div className="border-b border-black/10 p-4 md:p-5">
        <div className="flex items-center gap-2">
          <Users className="size-5 shrink-0" />
          <span className="hidden font-bold md:block">Messages</span>
        </div>
        <div className="app-muted mt-2 hidden items-center gap-1.5 text-xs md:flex">
          <span>{users.length} people</span>
        </div>
      </div>

      <div className="w-full flex-1 overflow-y-auto py-2">
        {users.length > 0 ? (
          users.map((user) => (
            <button
              key={user._id}
              onClick={() => setSelectedUser(user)}
              aria-pressed={selectedUser?._id === user._id}
              title={user.fullName}
              className={`flex w-full items-center gap-3 border-l-[3px] px-3 py-3 text-left transition-colors hover:bg-black/[.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2457ff] md:px-4 ${
                selectedUser?._id === user._id
                  ? "border-[#2457ff] bg-black/[.045]"
                  : "border-transparent"
              }`}
            >
              <div className="relative mx-auto shrink-0 md:mx-0">
                <Avatar
                  src={user.profilePicture}
                  user={user}
                  alt=""
                  className="size-10 rounded-full object-cover"
                />
              </div>

              <div className="hidden min-w-0 flex-1 md:block">
                <div className="truncate text-sm font-bold">{user.fullName}</div>
                <div className="app-muted mt-0.5 truncate text-xs">
                  {user.headline || user.userName || "Commune member"}
                </div>
              </div>
            </button>
          ))
        ) : error ? (
          <div className="px-4 py-6 text-center text-xs text-red-700 md:text-left" role="alert">
            <p>Contacts couldn&apos;t load.</p>
            <button type="button" onClick={getUsers} className="mt-2 font-bold underline underline-offset-2">
              Try again
            </button>
          </div>
        ) : (
          <div className="app-muted px-4 py-6 text-center text-xs md:text-left">
            No people to message yet.
          </div>
        )}
      </div>
    </aside>
  );
};

export default UserList;
