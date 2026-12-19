import { ArrowUpRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="border-t border-black/10 bg-[#171915] text-[#f4f1ea]">
    <div className="mx-auto grid max-w-[1380px] gap-10 px-5 py-12 md:px-8 lg:grid-cols-[1fr_auto] lg:items-end">
      <div>
        <Link to="/" className="inline-flex items-center gap-3" aria-label="Commune home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#d4f64a] text-xs font-black text-[#171915]">C°</span>
          <span className="text-sm font-black tracking-[.18em]">COMMUNE</span>
        </Link>
        <p className="mt-4 max-w-md text-sm leading-6 text-white/55">
          Find your people, build meaningful projects, and show what you can do.
        </p>
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:gap-10">
        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-white/70" aria-label="Footer navigation">
          <Link to="/" className="transition hover:text-[#d4f64a]">Home</Link>
          <a href="/#how-it-works" className="transition hover:text-[#d4f64a]">How it works</a>
          <a href="/#about" className="transition hover:text-[#d4f64a]">About</a>
          <Link to="/signup" className="transition hover:text-[#d4f64a]">Join Commune</Link>
        </nav>

        <a
          href="https://github.com/Sakshamc0des"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm font-bold transition hover:border-[#d4f64a] hover:text-[#d4f64a]"
        >
          <Github size={17} />
          Developed by Saksham
          <ArrowUpRight size={14} />
        </a>
      </div>
    </div>

    <div className="border-t border-white/10">
      <p className="mx-auto max-w-[1380px] px-5 py-4 text-xs text-white/45 md:px-8">
        © {new Date().getFullYear()} Commune. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
