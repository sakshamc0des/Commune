import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Bell, Eye, MessageSquare, ThumbsUp, Trash2, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { axiosInstance } from './axios';
import Avatar from './components/Avatar';

const NotificationsPage = () => {
  const queryClient = useQueryClient();
  const {
    data: notifications = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['notifications'],
    queryFn: async () => {
      const { data } = await axiosInstance.get('/notifications');
      return data;
    },
    onError: () => toast.error('Failed to fetch notifications'),
  });

  const { mutate: markAsRead } = useMutation({
    mutationFn: (id) => axiosInstance.put(`/notifications/${id}/read`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
    onError: () => toast.error('Could not mark notification as read'),
  });

  const { mutate: deleteNotification } = useMutation({
    mutationFn: (id) => axiosInstance.delete(`/notifications/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      toast.success('Notification deleted');
    },
    onError: () => toast.error('Could not delete notification'),
  });

  const notificationIcon = (type) => {
    switch (type) {
      case 'like': return <ThumbsUp size={17} />;
      case 'comment': return <MessageSquare size={17} />;
      case 'connectionAccepted': return <UserPlus size={17} />;
      default: return <Bell size={17} />;
    }
  };

  const notificationText = (notification) => {
    const actor = notification.relatedUser;
    const name = actor?.fullName || actor?.name || 'Someone';
    const username = actor?.username || actor?.userName;
    const profileLink = username ? `/profile/${username}` : null;
    const actorName = profileLink ? (
      <Link to={profileLink} className="font-bold underline decoration-[#2457ff]/40 underline-offset-2 hover:text-[#2457ff]">{name}</Link>
    ) : <strong>{name}</strong>;

    switch (notification.type) {
      case 'like': return <>{actorName} liked your post</>;
      case 'comment': return <>{actorName} commented on your post</>;
      case 'connectionAccepted': return <>{actorName} accepted your connection request</>;
      default: return <>{actorName} interacted with your profile</>;
    }
  };

  return (
    <main className="app-page px-4 py-7 sm:px-6 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-[1000px]">
        <section className="app-card overflow-hidden rounded-3xl shadow-sm">
          <header className="flex items-center gap-4 border-b border-black/10 px-5 py-6 sm:px-8">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#d4f64a] text-[#171915]">
              <Bell size={21} />
            </span>
            <div>
              <p className="app-muted text-xs font-black uppercase tracking-[.16em]">Stay in the loop</p>
              <h1 className="display-serif mt-1 text-3xl sm:text-4xl">Notifications</h1>
            </div>
          </header>

          <div className="grid gap-3 p-4 sm:p-6">
            {isLoading ? (
              <p className="app-muted rounded-2xl p-6 text-center">Loading notifications…</p>
            ) : isError ? (
              <p role="alert" className="rounded-2xl bg-red-50 p-5 text-sm text-red-700 dark:bg-red-950/30 dark:text-red-300">
                Notifications could not be loaded. Please try again.
              </p>
            ) : notifications.length ? (
              notifications.map((notification) => {
                const actor = notification.relatedUser || {};
                const actorName = actor.fullName || actor.name || 'Community member';
                const username = actor.username || actor.userName;
                return (
                  <article
                    key={notification._id}
                    className={`app-card-raised flex items-start gap-3 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:shadow-sm sm:gap-4 sm:p-5 ${
                      !notification.read ? 'border-l-4 border-l-[#2457ff]' : ''
                    }`}
                  >
                    {username ? (
                      <Link to={`/profile/${username}`} className="shrink-0">
                        <Avatar src={actor.profilePicture} user={actor} alt={actorName} className="h-11 w-11 rounded-full object-cover sm:h-12 sm:w-12" />
                      </Link>
                    ) : (
                      <Avatar src={actor.profilePicture} user={actor} alt={actorName} className="h-11 w-11 shrink-0 rounded-full object-cover sm:h-12 sm:w-12" />
                    )}
                    <span className="app-soft app-muted mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full">
                      {notificationIcon(notification.type)}
                    </span>
                    <div className="min-w-0 flex-1 pt-1">
                      <p className="text-sm leading-6">{notificationText(notification)}</p>
                      <p className="app-muted mt-1 text-xs">
                        {notification.createdAt
                          ? formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })
                          : 'Recently'}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      {!notification.read && (
                        <button
                          onClick={() => markAsRead(notification._id)}
                          className="app-muted grid h-9 w-9 place-items-center rounded-xl transition hover:bg-[#2457ff]/10 hover:text-[#2457ff]"
                          aria-label="Mark as read"
                          title="Mark as read"
                        >
                          <Eye size={17} />
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotification(notification._id)}
                        className="app-muted grid h-9 w-9 place-items-center rounded-xl transition hover:bg-red-500/10 hover:text-red-500"
                        aria-label="Delete notification"
                        title="Delete notification"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="app-soft rounded-2xl px-6 py-12 text-center">
                <Bell size={24} className="app-muted mx-auto" />
                <p className="mt-3 font-bold">You&apos;re all caught up</p>
                <p className="app-muted mt-1 text-sm">New updates will show up here.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default NotificationsPage;
