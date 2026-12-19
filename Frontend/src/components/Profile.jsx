import { Link } from 'react-router-dom';
import Avatar from './Avatar';

export default function Profile({ user }) {
  const username = user?.username || user?.userName;
  const fullName = user?.fullName || 'Your profile';

  return (
    <section className="app-card overflow-hidden rounded-2xl shadow-sm">
      <div
        className="h-20 bg-cover bg-center"
        style={{ backgroundImage: `url("${user?.bannerImg || '/banner.png'}")` }}
      />
      <div className="-mt-9 px-5 pb-5 text-center">
        <Avatar
          src={user?.profilePicture}
          user={user}
          alt={fullName}
          className="mx-auto h-[72px] w-[72px] rounded-full border-4 border-[var(--surface)] object-cover"
        />
        {username ? (
          <Link to={`/profile/${username}`} className="mt-2 inline-block font-bold hover:text-[#2457ff]">
            {fullName}
          </Link>
        ) : (
          <p className="mt-2 font-bold">{fullName}</p>
        )}
        {user?.headline && <p className="app-muted mt-1 text-sm">{user.headline}</p>}
        <p className="app-muted mt-3 text-xs">
          {user?.connections?.length || 0} connections
        </p>
      </div>
    </section>
  );
}
