import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Camera, Check, Clock3, MapPin, UserPlus, Users, X } from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { axiosInstance } from "../axios";
import { useAuth } from "../context/AuthProvider";

const ProfileHeader = ({ userData, onSave, isOwnProfile, isSaving }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({});
  const { authUser } = useAuth();
  const queryClient = useQueryClient();
  const connections = userData.connections || [];
  const connectionCount = userData.connectionCount ?? connections.length;

  useEffect(() => {
    setEditedData({
      fullName: userData.fullName || "",
      headline: userData.headline || "",
      location: userData.location || "",
      profilePicture: userData.profilePicture || "",
      bannerImg: userData.bannerImg || "",
    });
  }, [userData]);

  const { data: connectionStatus, refetch: refreshConnectionStatus } = useQuery({
    queryKey: ["connectionStatus", userData._id],
    queryFn: async () => {
      const { data } = await axiosInstance.get(`/connections/status/${userData._id}`);
      return data;
    },
    enabled: Boolean(authUser && !isOwnProfile && userData._id),
    initialData: { status: "not_connected" },
  });

  const isConnected = connections.some((connection) =>
    String(connection?._id || connection) === String(authUser?._id),
  );
  const status = isConnected ? "connected" : connectionStatus?.status;

  const refreshProfileConnections = async () => {
    await refreshConnectionStatus();
    await queryClient.invalidateQueries({ queryKey: ["userProfile"] });
    await queryClient.invalidateQueries({ queryKey: ["connections"] });
    await queryClient.invalidateQueries({ queryKey: ["connectionRequests"] });
  };

  const { mutate: sendRequest, isLoading: isSending } = useMutation({
    mutationFn: () => axiosInstance.post(`/connections/request/${userData._id}`),
    onSuccess: async () => {
      toast.success("Connection request sent");
      await refreshProfileConnections();
    },
    onError: (error) => toast.error(error.response?.data?.message || "Could not send request"),
  });

  const { mutate: respondToRequest, isLoading: isResponding } = useMutation({
    mutationFn: ({ requestId, action }) => axiosInstance.put(`/connections/${action}/${requestId}`),
    onSuccess: async () => {
      toast.success("Connection request updated");
      await refreshProfileConnections();
    },
    onError: (error) => toast.error(error.response?.data?.message || "Could not update request"),
  });

  const { mutate: removeConnection, isLoading: isRemoving } = useMutation({
    mutationFn: () => axiosInstance.delete(`/connections/${userData._id}`),
    onSuccess: async () => {
      toast.success("Connection removed");
      await refreshProfileConnections();
    },
    onError: (error) => toast.error(error.response?.data?.message || "Could not remove connection"),
  });

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Choose an image file");
      return;
    }
    if (file.size > 3.5 * 1024 * 1024) {
      toast.error("Choose an image smaller than 3.5 MB");
      return;
    }

    const fieldName = event.target.name;
    const reader = new FileReader();
    reader.onloadend = () => {
      setEditedData((previous) => ({ ...previous, [fieldName]: reader.result }));
    };
    reader.onerror = () => toast.error("Could not read that image");
    reader.readAsDataURL(file);
  };

  const saveProfile = () => {
    onSave(editedData);
    setIsEditing(false);
  };

  const connectionActions = () => {
    const actionClass = "inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-60";
    if (status === "connected") {
      return (
        <div className="flex flex-wrap justify-center gap-2">
          <span className={`${actionClass} bg-emerald-500/10 text-emerald-700 dark:text-emerald-300`}>
            <Users size={16} /> Connected
          </span>
          <button type="button" disabled={isRemoving} onClick={() => removeConnection()} className={`${actionClass} app-soft app-muted hover:text-red-600`}>
            <X size={16} /> Remove
          </button>
        </div>
      );
    }
    if (status === "pending") {
      return (
        <button type="button" disabled className={`${actionClass} app-soft app-muted`}>
          <Clock3 size={16} /> Request pending
        </button>
      );
    }
    if (status === "received") {
      return (
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            disabled={isResponding}
            onClick={() => respondToRequest({ requestId: connectionStatus.requestId, action: "accept" })}
            className={`${actionClass} bg-[#2457ff] text-white hover:bg-[#1744d8]`}
          >
            <Check size={16} /> Accept
          </button>
          <button
            type="button"
            disabled={isResponding}
            onClick={() => respondToRequest({ requestId: connectionStatus.requestId, action: "reject" })}
            className={`${actionClass} app-soft app-muted`}
          >
            Decline
          </button>
        </div>
      );
    }
    return (
      <button
        type="button"
        disabled={isSending}
        onClick={() => sendRequest()}
        className={`${actionClass} bg-[#2457ff] text-white hover:bg-[#1744d8]`}
      >
        <UserPlus size={16} /> {isSending ? "Sending…" : "Connect"}
      </button>
    );
  };

  const textFieldClass = "app-input w-full rounded-xl px-3 py-2 text-sm outline-none focus:border-[#2457ff]";
  const displayName = userData.fullName || "Commune member";
  const banner = editedData.bannerImg || userData.bannerImg;

  return (
    <section className="app-card overflow-hidden rounded-3xl">
      <div
        className="relative h-40 bg-cover bg-center sm:h-56"
        style={{
          backgroundImage: banner
            ? `linear-gradient(90deg, rgba(15,18,16,.22), rgba(15,18,16,.02)), url("${banner}")`
            : "linear-gradient(120deg, #173b35 0%, #2457ff 55%, #c8df66 100%)",
        }}
      >
        {isEditing && (
          <label className="absolute right-4 top-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-[#171915] shadow">
            <Camera size={15} /> Update cover
            <input type="file" className="sr-only" name="bannerImg" onChange={handleImageChange} accept="image/*" />
          </label>
        )}
      </div>

      <div className="px-5 pb-6 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="relative -mt-12 flex min-w-0 items-end gap-4 sm:-mt-14">
            <div className="relative shrink-0">
              <div className="grid h-24 w-24 place-items-center overflow-hidden rounded-3xl border-4 border-[var(--surface)] bg-[var(--soft)] text-2xl font-bold text-[#2457ff] sm:h-28 sm:w-28">
                <span aria-hidden="true">{displayName.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</span>
                <img
                  className="absolute inset-0 h-full w-full rounded-3xl border-4 border-[var(--surface)] object-cover"
                  src={editedData.profilePicture || userData.profilePicture || "/avatar.png"}
                  alt={displayName}
                  onError={(event) => { event.currentTarget.hidden = true; }}
                />
              </div>
              {isEditing && (
                <label className="absolute -bottom-2 -right-2 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-[#2457ff] text-white shadow">
                  <Camera size={16} />
                  <input type="file" className="sr-only" name="profilePicture" onChange={handleImageChange} accept="image/*" />
                </label>
              )}
            </div>
            <div className="min-w-0 pb-1">
              {isEditing ? (
                <input
                  type="text"
                  aria-label="Full name"
                  value={editedData.fullName}
                  onChange={(event) => setEditedData({ ...editedData, fullName: event.target.value })}
                  className={`${textFieldClass} max-w-sm text-xl font-bold`}
                />
              ) : (
                <h1 className="truncate text-2xl font-bold tracking-tight sm:text-3xl">{displayName}</h1>
              )}
              {isEditing ? (
                <input
                  type="text"
                  aria-label="Profile headline"
                  value={editedData.headline}
                  onChange={(event) => setEditedData({ ...editedData, headline: event.target.value })}
                  className={`${textFieldClass} mt-2 max-w-lg`}
                  placeholder="Add a short professional headline"
                />
              ) : (
                <p className="app-muted mt-1 max-w-2xl text-sm sm:text-base">
                  {userData.headline || "Add a headline to introduce yourself"}
                </p>
              )}
              <div className="app-muted mt-2 flex items-center gap-1.5 text-xs sm:text-sm">
                <MapPin size={14} />
                {isEditing ? (
                  <input
                    type="text"
                    aria-label="Location"
                    value={editedData.location}
                    onChange={(event) => setEditedData({ ...editedData, location: event.target.value })}
                    className={`${textFieldClass} max-w-xs`}
                    placeholder="Add your location"
                  />
                ) : (
                  <span>{userData.location || "Location not added"} · {connectionCount} connections</span>
                )}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">
            {isOwnProfile ? (
              isEditing ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setEditedData({
                        fullName: userData.fullName || "",
                        headline: userData.headline || "",
                        location: userData.location || "",
                        profilePicture: userData.profilePicture || "",
                        bannerImg: userData.bannerImg || "",
                      });
                      setIsEditing(false);
                    }}
                    className="app-soft app-muted min-h-10 rounded-full px-4 text-sm font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={saveProfile}
                    className="min-h-10 rounded-full bg-[#2457ff] px-5 text-sm font-bold text-white hover:bg-[#1744d8] disabled:opacity-60"
                  >
                    {isSaving ? "Saving…" : "Save profile"}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="app-soft rounded-full px-5 py-2.5 text-sm font-bold transition hover:bg-[#2457ff] hover:text-white"
                >
                  Edit profile
                </button>
              )
            ) : authUser ? connectionActions() : (
              <Link to="/login" className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#2457ff] px-5 text-sm font-bold text-white hover:bg-[#1744d8]">
                <UserPlus size={16} /> Log in to connect
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileHeader;
