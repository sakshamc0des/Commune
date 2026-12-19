import { Link } from 'react-router-dom';
import { UserCheck } from 'lucide-react';
import Avatar from './Avatar';

function UserCard({ user }) {
  const username = user.username || user.userName;
  const name = user.fullName || user.name || 'Commune member';

  return (
    <article className="app-card-raised flex flex-col items-center rounded-2xl p-5 text-center transition hover:-translate-y-0.5 hover:shadow-md">
      {username ? (
        <Link to={`/profile/${username}`} className="flex flex-col items-center">
          <Avatar src={user.profilePicture} user={user} alt={name} className="mb-3 h-16 w-16 rounded-full object-cover" />
          <h3 className="font-bold">{name}</h3>
        </Link>
      ) : (
        <>
          <Avatar src={user.profilePicture} user={user} alt={name} className="mb-3 h-16 w-16 rounded-full object-cover" />
          <h3 className="font-bold">{name}</h3>
        </>
      )}
      <p className="app-muted mt-1 text-sm">{user.headline || user.location || 'Commune member'}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-600/10 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
        <UserCheck size={14} />
        Connected
      </span>
    </article>
  );
}

export default UserCard;
