import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { Check, Clock, UserCheck, UserPlus, X } from 'lucide-react';
import { axiosInstance } from '../axios';
import Avatar from './Avatar';

const RecommendedUser = ({ user }) => {
  const queryClient = useQueryClient();
  const username = user.username || user.userName;
  const fullName = user.fullName || user.name || 'Commune member';
  const { data: connectionStatus, isLoading } = useQuery({
    queryKey: ['connectionStatus', user._id],
    queryFn: () => axiosInstance.get(`/connections/status/${user._id}`),
    initialData: { data: { status: 'not_connected' } },
  });

  const refreshConnectionData = () => {
    queryClient.invalidateQueries({ queryKey: ['connectionStatus', user._id] });
    queryClient.invalidateQueries({ queryKey: ['connections'] });
    queryClient.invalidateQueries({ queryKey: ['connectionRequests'] });
  };

  const { mutate: sendConnectionRequest, isLoading: isRequesting } = useMutation({
    mutationFn: (userId) => axiosInstance.post(`/connections/request/${userId}`),
    onSuccess: () => {
      toast.success('Connection request sent');
      refreshConnectionData();
    },
    onError: (error) => toast.error(error.response?.data?.error || 'Could not send request'),
  });
  const { mutate: acceptRequest } = useMutation({
    mutationFn: (requestId) => axiosInstance.put(`/connections/accept/${requestId}`),
    onSuccess: () => {
      toast.success('Connection request accepted');
      refreshConnectionData();
    },
    onError: (error) => toast.error(error.response?.data?.error || 'Could not accept request'),
  });
  const { mutate: rejectRequest } = useMutation({
    mutationFn: (requestId) => axiosInstance.put(`/connections/reject/${requestId}`),
    onSuccess: () => {
      toast.success('Connection request declined');
      refreshConnectionData();
    },
    onError: (error) => toast.error(error.response?.data?.error || 'Could not decline request'),
  });

  const status = connectionStatus?.data?.status;
  const requestId = connectionStatus?.data?.requestId;

  return (
    <article className="app-card-raised flex items-center justify-between gap-3 rounded-2xl p-3 transition hover:shadow-sm sm:p-4">
      <Link to={username ? `/profile/${username}` : '/network'} className="flex min-w-0 flex-1 items-center">
        <Avatar
          src={user.profilePicture}
          user={user}
          alt={fullName}
          className="mr-3 h-12 w-12 shrink-0 rounded-full object-cover"
        />
        <span className="min-w-0">
          <strong className="block truncate text-sm">{fullName}</strong>
          <span className="app-muted mt-0.5 block truncate text-xs">
            {user.headline || user.location || 'Commune member'}
          </span>
        </span>
      </Link>
      {status === 'received' ? (
        <div className="flex shrink-0 gap-2">
          <button
            onClick={() => acceptRequest(requestId)}
            className="grid h-9 w-9 place-items-center rounded-full bg-emerald-600 text-white transition hover:bg-emerald-700"
            aria-label={`Accept ${fullName}'s request`}
          >
            <Check size={17} />
          </button>
          <button
            onClick={() => rejectRequest(requestId)}
            className="grid h-9 w-9 place-items-center rounded-full bg-red-600 text-white transition hover:bg-red-700"
            aria-label={`Decline ${fullName}'s request`}
          >
            <X size={17} />
          </button>
        </div>
      ) : (
        <button
          disabled={isLoading || isRequesting || status === 'connected' || status === 'pending'}
          onClick={() => sendConnectionRequest(user._id)}
          className={`flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition ${
            status === 'connected'
              ? 'bg-emerald-600/10 text-emerald-700 dark:text-emerald-300'
              : status === 'pending'
                ? 'app-soft app-muted'
                : 'bg-[#2457ff] text-white hover:bg-[#1744d8]'
          } disabled:cursor-default`}
        >
          {isLoading || isRequesting ? null : status === 'connected' ? <UserCheck size={15} /> : status === 'pending' ? <Clock size={15} /> : <UserPlus size={15} />}
          {isLoading || isRequesting ? 'Loading' : status === 'connected' ? 'Connected' : status === 'pending' ? 'Pending' : 'Connect'}
        </button>
      )}
    </article>
  );
};

export default RecommendedUser;
