import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Bell,
  Building2,
  Compass,
  FolderKanban,
  Github,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Moon,
  Sun,
  Target,
  UserRound,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthProvider';

const workspaceLinks = [
  ['Overview', 'Dashboard', LayoutDashboard],
  ['Student Profile', 'Profile', UserRound],
  ['Team Formation', 'Projects', FolderKanban],
  ['Project Mentor', 'Mentor', FolderKanban],
  ['Ask Commune', 'Ask Commune', MessageSquareText],
  ['Career', 'Career', Target],
  ['Proof of Work', 'Proof', Github],
  ['Innovation', 'Innovation', Compass],
  ['Portals', 'Portals', Building2],
];

const publicLinks = [
  ['Community', '/'],
  ['How it works', '/#how-it-works'],
  ['About', '/#about'],
];

export default function Navbar({ workspaceTab, setWorkspaceTab }) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const { authUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const visiblePublicLinks = import.meta.env.VITE_QA_MODE === 'true' && authUser
    ? [...publicLinks, ['QA profiles', '/qa/people']]
    : publicLinks;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    setOpen(false);
  }, [authUser]);

  const signOut = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  if (authUser) {
    const navItems = [
      ...workspaceLinks.map(([label, key, icon]) => ({
        label,
        key,
        icon,
      })),
      { label: 'Find / Add Friends', to: '/network', icon: UserRound },
      { label: 'Messages', to: '/chats', icon: MessageSquareText },
      { label: 'Notifications', to: '/notifications', icon: Bell },
    ];

    const navigation = (
      <>
        <nav className="grid gap-1" aria-label="Primary navigation">
          {navItems.map(({ label, to, key, icon: Icon }) => {
            if (key) {
              const isActive = location.pathname === '/intelligence' && workspaceTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setWorkspaceTab(key);
                    setOpen(false);
                    navigate('/intelligence');
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`app-nav-link flex h-11 items-center gap-3 rounded-xl px-3 text-left text-sm font-bold transition ${
                    isActive ? 'bg-[#171915] text-white' : ''
                  }`}
                >
                  <Icon size={18} />
                  {label}
                </button>
              );
            }
            return (
              <NavLink
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `app-nav-link flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-bold transition ${
                    isActive ? 'bg-[#171915] text-white' : ''
                  }`
                }
              >
                <Icon size={18} />
                {label}
              </NavLink>
            );
          })}
        </nav>
        <div className="mt-auto grid gap-2 border-t border-black/10 pt-4">
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-bold text-[#606258] transition hover:bg-black/[.055]"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            {theme === 'light' ? 'Dark theme' : 'Light theme'}
          </button>
          <button
            onClick={signOut}
            className="flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-bold text-[#606258] transition hover:bg-black/[.055] hover:text-[#171915]"
          >
            <LogOut size={18} />
            Sign out
          </button>
        </div>
      </>
    );

    return (
      <>
        <aside className="app-sidebar fixed inset-y-0 left-0 z-50 hidden w-64 flex-col overflow-y-auto border-r p-5 md:flex">
          <Link to="/intelligence" className="mb-8 flex h-12 items-center gap-2.5 px-2" aria-label="Commune workspace">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#171915] text-[11px] font-black text-white">C°</span>
            <span className="text-[15px] font-black tracking-[.18em]">COMMUNE</span>
          </Link>
          {navigation}
        </aside>

        <header className="app-sidebar fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between border-b px-4 backdrop-blur-xl md:hidden">
          <Link to="/intelligence" className="flex items-center gap-2" aria-label="Commune workspace">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#171915] text-[10px] font-black text-white">C°</span>
            <span className="text-sm font-black tracking-[.16em]">COMMUNE</span>
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="grid h-10 w-10 place-items-center rounded-full border border-black/10"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </header>
        {open && (
          <>
            <button
              className="fixed inset-0 z-40 bg-black/25 md:hidden"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
            />
            <aside className="app-sidebar fixed bottom-0 left-0 top-14 z-50 flex w-72 flex-col overflow-y-auto border-r p-5 shadow-xl md:hidden">
              {navigation}
            </aside>
          </>
        )}
      </>
    );
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <nav className="app-sidebar mx-auto max-w-[1380px] rounded-2xl border border-black/10 shadow-[0_10px_40px_rgba(24,25,21,.08)] backdrop-blur-xl" aria-label="Primary navigation">
        <div className="flex h-16 items-center justify-between px-4 md:px-5">
          <Link to="/" className="group flex items-center gap-2.5" aria-label="Commune home">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#171915] text-[11px] font-black tracking-tight text-white transition-transform duration-300 group-hover:rotate-6">C°</span>
            <span className="text-[15px] font-black tracking-[.18em]">COMMUNE</span>
          </Link>
          <div className="hidden items-center gap-1 md:flex">
            {visiblePublicLinks.map(([label, path]) => (
              <NavLink key={path} to={path} className="rounded-full px-4 py-2 text-sm font-semibold text-[#606258] transition-colors hover:bg-black/[.055] hover:text-[#171915]">
                {label}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="grid h-10 w-10 place-items-center rounded-full border border-black/10 text-[#606258] transition hover:bg-black/[.055] hover:text-[#171915]"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <Link to="/login" className="flex h-10 items-center px-3 text-sm font-bold">Log in</Link>
            <Link to="/signup" className="flex h-10 items-center gap-2 rounded-full bg-[#2457ff] px-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1744d8]">
              Join Commune <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
