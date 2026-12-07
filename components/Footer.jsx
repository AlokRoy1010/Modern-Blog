import { ArrowUpRight, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#17211d] text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime text-lg font-black text-ink">D.</span>
              <span className="text-lg font-extrabold">the daily edit</span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">A little corner of the internet for big ideas, fresh perspectives and stories worth your time.</p>
          </div>
          <div>
            <h3 className="text-sm font-bold">Explore</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-white/55">
              <a className="hover:text-lime" href="#home">Home</a>
              <a className="hover:text-lime" href="#about">About us</a>
              <a className="hover:text-lime" href="#blogs">Latest blogs</a>
              <a className="hover:text-lime" href="#categories">Categories</a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold">Say hello</h3>
            <a href="mailto:hello@thedailyedit.com" className="mt-5 inline-flex items-center gap-2 text-sm text-white/55 hover:text-lime">hello@thedailyedit.com <ArrowUpRight size={14} /></a>
            <div className="mt-6 flex gap-3">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" aria-label={["Instagram", "Twitter", "LinkedIn"][i]} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-lime hover:text-lime"><Icon size={17} /></a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© 2026 The Daily Edit. All rights reserved.</p>
          <p>Made for curious minds.</p>
        </div>
      </div>
    </footer>
  );
}
