import { ArrowUpRight, MessageSquareText } from "lucide-react";
import { Link } from "react-router-dom";

const NoChatSelected = () => {
  return (
    <section className="flex min-w-0 flex-1 flex-col items-center justify-center bg-[#f7f6f1] px-5 py-10 text-center">
      <div className="max-w-sm">
        <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-[#d4f64a] text-[#171915]">
          <MessageSquareText size={28} />
        </div>
        <p className="mt-6 text-xs font-black uppercase tracking-[.16em] text-[#2457ff]">Commune messages</p>
        <h1 className="display-serif mt-2 text-3xl leading-tight">A good conversation starts here.</h1>
        <p className="app-muted mt-3 text-sm leading-6">
          Pick someone from your contacts to open a chat. Want to meet someone new? Find them in your network first.
        </p>
        <Link
          to="/network"
          className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#171915] px-5 text-sm font-bold text-white transition hover:bg-[#2457ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2457ff] focus-visible:ring-offset-2"
        >
          Find people <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
};

export default NoChatSelected;