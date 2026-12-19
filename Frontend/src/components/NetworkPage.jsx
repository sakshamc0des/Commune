import React, { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, UserPlus } from 'lucide-react';
import { axiosInstance } from '../axios';
import FriendRequest from './FriendRequest';
import RecommendedUser from './RecommendedUser';
import UserCard from './UserCard';

const NetworkPage = () => {
  const [search, setSearch] = useState('');

  const {
    data: connectionRequests = [],
    isLoading: requestsLoading,
    isError: requestsError,
  } = useQuery({
    queryKey: ['connectionRequests'],
    queryFn: async () => {
      const { data } = await axiosInstance.get('/connections/requests');
      return data;
    },
  });

  const {
    data: connections = [],
    isLoading: connectionsLoading,
    isError: connectionsError,
  } = useQuery({
    queryKey: ['connections'],
    queryFn: async () => {
      const { data } = await axiosInstance.get('/connections');
      return data;
    },
  });

  const {
    data: suggestedUsers = [],
    isLoading: suggestionsLoading,
    isError: suggestionsError,
  } = useQuery({
    queryKey: ['recommendedUsers'],
    queryFn: async () => {
      const { data } = await axiosInstance.get('/post/suggestions/users');
      return data;
    },
  });

  const filteredUsers = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return suggestedUsers;
    return suggestedUsers.filter((user) =>
      [user.fullName, user.headline, user.username]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term)),
    );
  }, [search, suggestedUsers]);

  return (
    <main className="app-page px-4 py-7 sm:px-6 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-[1100px] space-y-5">
          <section className="app-card overflow-hidden rounded-3xl p-5 shadow-sm sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="app-muted text-xs font-black uppercase tracking-[.16em]">Your community</p>
                <h1 className="display-serif mt-2 text-4xl sm:text-5xl">My Network</h1>
              </div>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#d4f64a]">
                <UserPlus size={20} />
              </span>
            </div>

            <section className="mt-7 border-t border-black/10 pt-6">
              <div className="mb-5">
                <h2 className="text-xl font-black">Find friends</h2>
                <p className="app-muted mt-1 text-sm">Search people and send a connection request.</p>
              </div>
              <label className="app-input flex h-12 items-center gap-3 rounded-xl px-4 focus-within:border-[#2457ff]">
                <Search size={17} className="app-muted shrink-0" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by name, username, or interest"
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none"
                  aria-label="Search friends"
                />
              </label>

              {suggestionsLoading ? (
                <p className="app-muted mt-5 text-sm">Finding people to connect with…</p>
              ) : suggestionsError ? (
                <p role="alert" className="mt-5 text-sm text-red-700">Could not load friend suggestions. Please try again.</p>
              ) : filteredUsers.length ? (
                <div className="mt-6 grid gap-2 divide-y divide-black/[.07]">
                  {filteredUsers.map((user) => <RecommendedUser key={user._id} user={user} />)}
                </div>
              ) : (
                <p className="app-soft app-muted mt-5 rounded-xl p-4 text-sm">
                  {search ? 'No people match your search.' : 'No new friend suggestions right now.'}
                </p>
              )}
            </section>
          </section>

          <section className="app-card rounded-3xl p-5 shadow-sm sm:p-7">
            <h2 className="text-xl font-black">Connection requests</h2>
            {requestsLoading ? (
              <p className="app-muted mt-4 text-sm">Loading connection requests…</p>
            ) : requestsError ? (
              <p role="alert" className="mt-4 text-sm text-red-700">Could not load connection requests. Please try again.</p>
            ) : connectionRequests.length ? (
              <div className="mt-5 grid gap-3">
                {connectionRequests.map((request) => <FriendRequest key={request.id || request._id} request={request} />)}
              </div>
            ) : (
              <p className="app-soft app-muted mt-4 rounded-xl p-4 text-sm">You don&apos;t have any pending requests.</p>
            )}
          </section>

          <section className="app-card rounded-3xl p-5 shadow-sm sm:p-7">
            <h2 className="text-xl font-black">My connections</h2>
            {connectionsLoading ? (
              <p className="app-muted mt-4 text-sm">Loading your connections…</p>
            ) : connectionsError ? (
              <p role="alert" className="mt-4 text-sm text-red-700">Could not load your connections. Please try again.</p>
            ) : connections.length ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {connections.map((connection) => (
                  <UserCard key={connection._id} user={connection} isConnection />
                ))}
              </div>
            ) : (
              <p className="app-soft app-muted mt-4 rounded-xl p-4 text-sm">Your connections will appear here.</p>
            )}
          </section>
      </div>
    </main>
  );
};

export default NetworkPage;
