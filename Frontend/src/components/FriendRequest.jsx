import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { axiosInstance } from '../axios';
import Avatar from './Avatar';

const FriendRequest = ({ request }) => {
  const queryClient = useQueryClient();
  const sender = request.sender || {};
  const username = sender.username || sender.userName;
  const name = sender.fullName || sender.name || 'Commune member';

  const refreshRequests = () => {
    queryClient.invalidateQueries({ queryKey: ['connectionRequests'] });
    queryClient.invalidateQueries({ queryKey: ['connections'] });
    queryClient.invalidateQueries({ queryKey: ['recommendedUsers'] });
  };

  const { mutate: accept, isLoading: isAccepting } = useMutation({
    mutationFn: () => axiosInstance.put(`/connections/accept/${request._id || request.id}`),
    onSuccess: () => {
      toast.success('Connection request accepted');
      refreshRequests();
    },
    onError: (error) => toast.error(error.response?.data?.error || 'Could not accept request'),
  });
  const { mutate: reject, isLoading: isRejecting } = useMutation({
    mutationFn: () => axiosInstance.put(`/connections/reject/${request._id || request.id}`),
    onSuccess: () => {
      toast.success('Connection request declined');
      refreshRequests();
    },
    onError: (error) => toast.error(error.response?.data?.error || 'Could not decline request'),
  });

  return (
    <article className="app-card-raised flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4 sm:p-5">
      <div className="flex min-w-0 items-center gap-3">
        {username ? (
          <Link to={`/profile/${username}`} className="shrink-0">
            <Avatar src={sender.profilePicture} user={sender} alt={name} className="h-12 w-12 rounded-full object-cover" />
          </Link>
        ) : (
          <Avatar src={sender.profilePicture} user={sender} alt={name} className="h-12 w-12 shrink-0 rounded-full object-cover" />
        )}
        <div className="min-w-0">
          {username ? (
            <Link to={`/profile/${username}`} className="font-bold hover:text-[#2457ff]">{name}</Link>
          ) : (
            <p className="font-bold">{name}</p>
          )}
          <p className="app-muted mt-0.5 truncate text-sm">{sender.headline || 'Wants to connect with you'}</p>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button
          disabled={isAccepting || isRejecting}
          onClick={() => accept()}
          className="rounded-full bg-[#2457ff] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#1744d8] disabled:opacity-60"
        >
          Accept
        </button>
        <button
          disabled={isAccepting || isRejecting}
          onClick={() => reject()}
          className="app-soft app-muted rounded-full px-4 py-2 text-sm font-bold transition hover:bg-red-500/10 hover:text-red-500 disabled:opacity-60"
        >
          Decline
        </button>
      </div>
    </article>
  );
};

export default FriendRequest;
