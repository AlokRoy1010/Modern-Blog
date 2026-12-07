import Header from "../components/Header";
import Footer from "../components/Footer";
import BlogCard from "../components/BlogCard";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";

const posts = [
  {
    category: "Lifestyle", date: "Dec 04, 2026",
    title: "The art of slowing down in a fast-moving world",
    description: "Small rituals and mindful moments that help you make more room for what really matters.",
    image: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=1000&q=85",
  },
  {
    category: "Travel", date: "Nov 28, 2026",
    title: "A weekend escape: finding wonder close to home",
    description: "You don't need to go far to find a fresh perspective. Sometimes the best adventures are nearby.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    category: "Creativity", date: "Nov 21, 2026",
    title: "Make space for creativity, one day at a time",
    description: "A practical guide to building a creative habit, getting unstuck and following your curiosity.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=85",
  },
  {
    category: "Culture", date: "Nov 15, 2026",
    title: "Why the stories we share bring us together",
    description: "From books to conversations, explore how stories shape the way we understand each other.",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=85",
  },
];

const categories = ["All stories", "Lifestyle", "Travel", "Creativity", "Culture"];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section id="home" className="relative overflow-hidden">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-lime/30 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 md:grid-cols-[1.05fr_.95fr] md:pb-28 md:pt-24">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-forest"><Sparkles size={14} /> Ideas for everyday living</div>
              <p className="mt-8 text-sm font-bold uppercase tracking-[.2em] text-forest">Welcome to The Daily Edit</p>
              <h1 className="mt-4 max-w-2xl text-5xl font-black leading-[1.06] tracking-[-.055em] sm:text-6xl lg:text-7xl">A fresh take on <span className="font-serif font-medium italic text-forest">everyday</span> things.</h1>
              <p className="mt-7 max-w-lg text-base leading-8 text-muted">Thoughtful stories, useful ideas and a little inspiration to help you see the world differently. Take a break, explore a story and stay curious.</p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#blogs" className="inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-bold text-white shadow-lg shadow-forest/15 transition hover:-translate-y-0.5 hover:bg-ink">Explore blogs <ArrowUpRight size={17} /></a>
                <a href="#about" className="inline-flex items-center gap-2 px-3 py-3 text-sm font-bold text-ink">Who we are <ArrowDown size={15} /></a>
              </div>
              <div className="mt-12 flex items-center gap-4 border-t border-black/10 pt-6">
                <div className="flex -space-x-2">
                  {["photo-1534528741775-53994a69daeb", "photo-1500648767791-00dcc994a43e", "photo-1531123897727-8f129e1688ce"].map((img) => <img key={img} src={`https://images.unsplash.com/${img}?auto=format&fit=crop&w=80&q=80`} alt="Reader" className="h-9 w-9 rounded-full border-2 border-cream object-cover" />)}
                </div>
                <p className="text-xs leading-5 text-muted"><strong className="text-ink">Made for curious minds</strong><br />Fresh perspectives, every week.</p>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -left-5 top-12 z-10 hidden rounded-2xl bg-lime p-4 shadow-soft sm:block">
                <p className="text-xs font-bold uppercase tracking-wider text-forest">Read. Reflect.</p><p className="mt-1 text-lg font-black">Repeat.</p>
              </div>
              <div className="grid grid-cols-[1fr_.72fr] items-end gap-3 sm:gap-5">
                <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85" alt="Warm creative workspace" className="h-[330px] w-full rounded-[2rem] object-cover sm:h-[440px]" />
                <div className="space-y-3 pb-8">
                  <img src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=600&q=85" alt="Sunrise over a green landscape" className="h-40 w-full rounded-[2rem] object-cover sm:h-56" />
                  <div className="rounded-[1.5rem] bg-forest p-5 text-white sm:p-6">
                    <p className="text-3xl font-black tracking-tight">01<span className="text-lime">/</span>week</p>
                    <p className="mt-2 text-xs leading-5 text-white/65">A new perspective, delivered regularly.</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 right-8 rounded-full border border-black/10 bg-white px-5 py-3 text-xs font-bold shadow-soft">Curiosity looks good on you ✳</div>
            </div>
          </div>
        </section>

        <section id="about" className="border-y border-black/5 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-5 py-8 sm:px-8 md:flex-row md:items-center">
            <p className="max-w-2xl text-sm leading-7 text-muted"><strong className="text-ink">The Daily Edit</strong> is an independent blog about living thoughtfully. We collect ideas and perspectives that make ordinary days a little more interesting.</p>
            <a href="#blogs" className="shrink-0 text-sm font-bold text-forest">Get to know our stories ↗</a>
          </div>
        </section>

        <section id="blogs" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-forest">The journal</p>
              <h2 className="mt-3 text-4xl font-black tracking-[-.04em] sm:text-5xl">Latest stories<span className="text-forest">.</span></h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-muted">Ideas to inspire your next thought, your next plan or simply your next coffee break.</p>
            </div>
            <a href="#categories" className="inline-flex items-center gap-2 text-sm font-bold text-forest">Browse all topics <ArrowUpRight size={16} /></a>
          </div>

          <div id="categories" className="mt-9 flex flex-wrap gap-2">
            {categories.map((category, i) => <a key={category} href="#blogs" className={`rounded-full px-4 py-2.5 text-xs font-bold transition ${i === 0 ? "bg-forest text-white" : "border border-black/10 bg-white text-muted hover:border-forest hover:text-forest"}`}>{category}</a>)}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((post) => <BlogCard key={post.title} post={post} />)}
          </div>
        </section>

        <section id="newsletter" className="px-5 pb-20 sm:px-8 md:pb-28">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-forest px-6 py-14 text-center text-white sm:px-12 md:py-20">
            <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border-[40px] border-white/5" />
            <div className="absolute -bottom-36 -left-20 h-72 w-72 rounded-full border-[40px] border-lime/10" />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-lime">The Sunday note</p>
              <h2 className="mt-4 text-4xl font-black tracking-[-.04em] sm:text-5xl">A little inspiration in your inbox.</h2>
              <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/65">Get our latest stories, thoughtful reads and favourite finds. No noise, just the good stuff.</p>
              <form className="mx-auto mt-8 flex max-w-lg flex-col gap-3 rounded-2xl bg-white p-2 sm:flex-row sm:rounded-full" action="#">
                <input type="email" required placeholder="Your email address" aria-label="Your email address" className="min-w-0 flex-1 rounded-full px-5 py-3 text-sm text-ink outline-none placeholder:text-muted/70" />
                <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-extrabold text-ink transition hover:bg-white">Subscribe <ArrowUpRight size={16} /></button>
              </form>
              <p className="mt-4 text-[11px] text-white/45">By subscribing, you agree to receive occasional emails from us.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
