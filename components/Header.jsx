 "use client";

import { useState } from "react";
import { Menu, X, Search, ArrowUpRight } from "lucide-react";

const links = [
  ["Home", "#home"], ["About", "#about"], ["Blogs", "#blogs"],
  ["Categories", "#categories"], ["Contact", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-cream/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#home" className="flex items-center gap-2.5" aria-label="The Daily Edit home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-forest text-lg font-black text-white">D.</span>
          <span className="text-lg font-extrabold tracking-tight">the daily<span className="text-forest"> edit</span></span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="text-sm font-semibold text-muted transition hover:text-forest">{label}</a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {searchOpen && (
            <input autoFocus placeholder="Search stories..." className="w-40 rounded-full border border-black/10 bg-white px-4 py-2 text-sm outline-none focus:border-forest" />
          )}
          <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Toggle search" className="grid h-10 w-10 place-items-center rounded-full border border-black/10 transition hover:bg-white">
            <Search size={17} />
          </button>
          <a href="#newsletter" className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-bold text-white transition hover:bg-ink">Subscribe <ArrowUpRight size={15} /></a>
        </div>

        <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border border-black/10 md:hidden" aria-label="Toggle menu">
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-cream px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-4">
            {links.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setOpen(false)} className="text-sm font-semibold text-muted">{label}</a>
            ))}
            <a href="#newsletter" onClick={() => setOpen(false)} className="mt-1 rounded-full bg-forest px-5 py-3 text-center text-sm font-bold text-white">Subscribe</a>
          </nav>
        </div>
      )}
    </header>
  );
}
