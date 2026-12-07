import { ArrowUpRight } from "lucide-react";

export default function BlogCard({ post }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-black/[0.06] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <a href="#newsletter" className="block overflow-hidden">
        <img src={post.image} alt={post.title} className="h-56 w-full object-cover transition duration-700 group-hover:scale-105" />
      </a>
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-[#edf3e9] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest">{post.category}</span>
          <span className="text-xs text-muted">{post.date}</span>
        </div>
        <h3 className="mt-5 text-xl font-extrabold leading-snug tracking-tight transition group-hover:text-forest">{post.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{post.description}</p>
        <a href="#newsletter" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-forest">Read story <ArrowUpRight size={16} /></a>
      </div>
    </article>
  );
}
