import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios'; // Direct import of axios
import toast from 'react-hot-toast';
import { Check, Clock, UserCheck, UserPlus, X } from 'lucide-react';
import Avatar from './components/Avatar';

const RecommendedUser = ({ user }) => {
  const queryClient = useQueryClient();

  // Fetch user connection status
  const { data: connectionStatus, isLoading } = useQuery({
    queryKey: ["connectionStatus", user._id],
    queryFn: () => axios.get(`/connections/status/${user._id}`),
    initialData: { data: { status: "not_connected" } },
  });

  // Send connection request mutation
  const { mutate: sendConnectionRequest, isLoading: isRequesting } = useMutation({
    mutationFn: (userId) => axios.post(`/connections/request/${userId}`),
    onSuccess: () => {
      toast.success("Connection request sent successfully");
      queryClient.invalidateQueries({ queryKey: ["connectionStatus", user._id] });
    },
    onError: (error) => {
      const errorMessage = error.response?.data?.error || "An error occurred while sending the connection request.";
      toast.error(errorMessage);
    },
  });

  // Accept connection request mutation
  const { mutate: acceptRequest } = useMutation({
    mutationFn: (requestId) => axios.put(`/connections/accept/${requestId}`),
    onSuccess: () => {
      toast.success("Connection request accepted");
      queryClient.invalidateQueries({ queryKey: ["connectionStatus", user._id] });
    },
    onError: (error) => {
      const errorMessage = error.response?.data?.error || "An error occurred while accepting the connection request.";
      toast.error(errorMessage);
    },
  });

  // Reject connection request mutation
  const { mutate: rejectRequest } = useMutation({
    mutationFn: (requestId) => axios.put(`/connections/reject/${requestId}`),
    onSuccess: () => {
      toast.success("Connection request rejected");
      queryClient.invalidateQueries({ queryKey: ["connectionStatus", user._id] });
    },
    onError: (error) => {
      const errorMessage = error.response?.data?.error || "An error occurred while rejecting the connection request.";
      toast.error(errorMessage);
    },
  });

  const renderButton = () => {
    if (isLoading || isRequesting) {
      return createButton('Loading...', 'bg-gray-200 text-gray-500');
    }

    switch (connectionStatus?.data?.status) {
      case "pending":
        return createButton('Pending', 'bg-yellow-500 text-white', [Clock, 'Pending']);
      case "received":
        return createConnectionActionButtons(connectionStatus.data.requestId);
      case "connected":
        return createButton('Connected', 'bg-green-500 text-white', [UserCheck, 'Connected']);
      default:
        return createButton('Connect', 'border-primary text-primary', [UserPlus, 'Connect'], handleConnect);
    }
  };

  const createButton = (label, styleClass, icon = null, onClick = null) => {
    const button = document.createElement('button');
    button.classList.add('px-3', 'py-1', 'rounded-full', 'text-sm', styleClass);
    if (icon) {
      const iconElement = document.createElement('span');
      iconElement.classList.add(icon[0]);
      button.appendChild(iconElement);
      button.appendChild(document.createTextNode(icon[1]));
    } else {
      button.appendChild(document.createTextNode(label));
    }
    if (onClick) button.addEventListener('click', onClick);
    return button;
  };

  const createConnectionActionButtons = (requestId) => {
    const container = document.createElement('div');
    container.classList.add('flex', 'gap-2', 'justify-center');

    const acceptButton = createActionButton(acceptRequest, requestId, 'bg-green-500', 'hover:bg-green-600', Check);
    const rejectButton = createActionButton(rejectRequest, requestId, 'bg-red-500', 'hover:bg-red-600', X);

    container.appendChild(acceptButton);
    container.appendChild(rejectButton);
    return container;
  };

  const createActionButton = (action, requestId, bgClass, hoverClass, Icon) => {
    const button = document.createElement('button');
    button.classList.add('rounded-full', 'p-1', 'flex', 'items-center', 'justify-center', bgClass, hoverClass, 'text-white');
    button.addEventListener('click', () => action(requestId));

    const iconElement = document.createElement('span');
    iconElement.classList.add(Icon);
    button.appendChild(iconElement);

    return button;
  };

  const handleConnect = () => {
    if (connectionStatus?.data?.status === "not_connected") {
      sendConnectionRequest(user._id);
    }
  };

  return (
    <div className='flex items-center justify-between mb-4'>
      <a href={`/profile/${user.username}`} className='flex items-center flex-grow'>
        <Avatar
          src={user.profilePicture}
          user={user}
          alt={user.fullName}
          className='w-12 h-12 rounded-full mr-3'
        />
        <div>
          <h3 className='font-semibold text-sm'>{user.fullName}</h3>
          <p className='text-xs text-info'>{user.headline}</p>
        </div>
      </a>
      {renderButton()}
    </div>
  );
};

export default RecommendedUser;
