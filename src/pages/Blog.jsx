import { useState } from 'react';
import { Link } from 'react-router-dom';
import NeuralBackground from '../components/NeuralBackground';
import { useInView } from '../hooks/useInView';

const POSTS = [
  { id: 1, title: 'Building Production-Grade RAG Systems at Scale', cat: 'RAG', catColor: '#8b5cf6', date: 'May 28, 2025', read: '8 min', tag: 'featured', excerpt: 'A deep dive into architecting retrieval-augmented generation systems that handle millions of queries with sub-second latency and near-perfect factual accuracy.', gradient: 'linear-gradient(135deg, #0d0d24, #1a0a3e)', author: 'James Liu' },
  { id: 2, title: 'Fine-tuning LLaMA 3 for Domain-Specific NLP Tasks', cat: 'LLM', catColor: '#00f5ff', date: 'May 15, 2025', read: '6 min', tag: '', excerpt: 'Step-by-step guide to fine-tuning open-source LLMs with LoRA/QLoRA on custom datasets, achieving GPT-4-level performance on specialized tasks.', gradient: 'linear-gradient(135deg, #0d0d24, #0a1a2e)', author: 'Priya Sharma' },
  { id: 3, title: 'The Future of AI Agents in Enterprise Automation', cat: 'AI Agents', catColor: '#ff006e', date: 'May 3, 2025', read: '7 min', tag: '', excerpt: 'How multi-agent orchestration frameworks are replacing traditional RPA solutions and what this means for enterprise software.', gradient: 'linear-gradient(135deg, #0d0d24, #2e0a1a)', author: 'Alex Morgan' },
  { id: 4, title: 'Bengali NLP: Challenges and State-of-the-Art Models', cat: 'NLP', catColor: '#ec4899', date: 'Apr 22, 2025', read: '10 min', tag: '', excerpt: 'An in-depth analysis of the unique challenges in Bengali NLP and the latest transformer models achieving SOTA results.', gradient: 'linear-gradient(135deg, #0d0d24, #1a0a1e)', author: 'James Liu' },
  { id: 5, title: 'MLOps Best Practices for 2025: A Comprehensive Guide', cat: 'MLOps', catColor: '#f97316', date: 'Apr 10, 2025', read: '9 min', tag: '', excerpt: 'From model versioning to automated retraining pipelines — everything you need to run ML systems reliably in production.', gradient: 'linear-gradient(135deg, #0d0d24, #1e0a0a)', author: 'Priya Sharma' },
  { id: 6, title: 'Vector Databases Compared: Pinecone vs Weaviate vs Qdrant', cat: 'RAG', catColor: '#8b5cf6', date: 'Mar 28, 2025', read: '5 min', tag: '', excerpt: 'A rigorous benchmark comparison of leading vector databases for production RAG workloads.', gradient: 'linear-gradient(135deg, #0d0d24, #0a0a1e)', author: 'Alex Morgan' },
];

const CATS = ['All', 'RAG', 'LLM', 'AI Agents', 'NLP', 'MLOps'];

function PostCard({ post, i, big }) {
  const [ref, inView] = useInView();
  return (
    <article ref={ref}
      className={`group rounded-2xl overflow-hidden transition-all duration-350 hover:-translate-y-2 reveal ${inView ? 'in-view' : ''}`}
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', transitionDelay: `${(i % 3) * 100}ms` }}>
      <div className={`relative overflow-hidden ${big ? 'h-56' : 'h-40'}`} style={{ background: post.gradient }}>
        <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 9px, rgba(0,0,0,0.04) 10px)' }} />
        {post.tag === 'featured' && (
          <div className="absolute top-3 left-3">
            <span className="text-xs font-mono px-2.5 py-1 rounded-full" style={{ background: 'rgba(0,245,255,0.2)', color: '#00f5ff', border: '1px solid rgba(0,245,255,0.3)' }}>✦ Featured</span>
          </div>
        )}
        <div className="absolute bottom-3 left-3">
          <span className="text-xs font-mono px-2.5 py-1 rounded-full" style={{ background: `${post.catColor}20`, color: post.catColor, border: `1px solid ${post.catColor}30` }}>{post.cat}</span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3 text-xs" style={{ color: '#475569' }}>
          <span>{post.author}</span>
          <span>·</span>
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.read} read</span>
        </div>
        <h2 className={`font-display font-bold text-white mb-3 leading-snug group-hover:text-[#00f5ff] transition-colors duration-200 ${big ? 'text-xl' : 'text-base'}`}>{post.title}</h2>
        {big && <p className="text-sm mb-4 leading-relaxed" style={{ color: '#64748b' }}>{post.excerpt}</p>}
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-medium" style={{ color: '#00f5ff' }}>
          Read Article
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Link>
      </div>
    </article>
  );
}

export default function Blog() {
  const [cat, setCat] = useState('All');
  const filtered = cat === 'All' ? POSTS : POSTS.filter(p => p.cat === cat);
  const [headRef, headIn] = useInView();
  const [newsRef, newsIn] = useInView();

  return (
    <main>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
        <NeuralBackground opacity={0.25} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(139,92,246,0.05) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto px-6">
          <nav className="flex items-center gap-2 text-xs mb-10" style={{ color: '#475569' }}>
            <Link to="/" className="hover:text-[#00f5ff] transition-colors">Home</Link>
            <span>/</span>
            <span style={{ color: '#00f5ff' }}>Blog</span>
          </nav>
          <div ref={headRef} className={`reveal ${headIn ? 'in-view' : ''}`}>
            <div className="section-label mb-4">Our Blog</div>
            <h1 className="font-display font-black mb-4" style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', color: '#fff', lineHeight: 1.1 }}>
              AI <span className="gradient-text-cyan">Insights</span>
            </h1>
            <p className="text-base max-w-xl" style={{ color: '#64748b' }}>Tutorials, research breakdowns, and practical guides from our engineering team.</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto px-6">
          {/* Featured post */}
          <div className="grid lg:grid-cols-5 gap-6 mb-16">
            <div className="lg:col-span-3">
              <PostCard post={POSTS[0]} i={0} big />
            </div>
            <div className="lg:col-span-2 flex flex-col gap-5">
              <PostCard post={POSTS[1]} i={1} />
              <PostCard post={POSTS[2]} i={2} />
            </div>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className="px-4 py-1.5 rounded-full text-sm transition-all duration-200"
                style={{
                  background: cat === c ? 'rgba(0,245,255,0.1)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${cat === c ? 'rgba(0,245,255,0.4)' : 'rgba(255,255,255,0.08)'}`,
                  color: cat === c ? '#00f5ff' : '#64748b',
                }}>
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => <PostCard key={p.id} post={p} i={i} />)}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20" style={{ background: 'var(--bg-secondary)' }}>
        <div ref={newsRef} className={`max-w-xl mx-auto px-6 text-center reveal ${newsIn ? 'in-view' : ''}`}>
          <div className="section-label mb-4 mx-auto w-fit">Stay Updated</div>
          <h2 className="font-display font-black text-2xl text-white mb-3">Get the Latest AI Insights</h2>
          <p className="text-sm mb-8" style={{ color: '#64748b' }}>Bi-weekly newsletter on RAG, LLMs, AI agents, and MLOps best practices.</p>
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl text-sm outline-none"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: '#e2e8f0' }}
            />
            <button className="btn-filled px-6 py-3 text-sm whitespace-nowrap">Subscribe →</button>
          </div>
        </div>
      </section>
    </main>
  );
}
