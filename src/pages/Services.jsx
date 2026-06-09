import { Link } from 'react-router-dom';
import NeuralBackground from '../components/NeuralBackground';
import { useInView } from '../hooks/useInView';

const SERVICES_FULL = [
  {
    id: 1, name: 'AI Agents & Automation', tag: 'AI', color: '#00f5ff',
    desc: 'We design and deploy intelligent autonomous agents capable of handling complex multi-step tasks, integrating with your existing tools and systems to automate repetitive workflows at scale.',
    features: ['Multi-agent orchestration', 'Tool use & function calling', 'Memory & context management', 'Human-in-the-loop workflows'],
    tech: ['LangChain', 'AutoGen', 'CrewAI', 'OpenAI', 'Anthropic Claude'],
    icon: 'M12 2L4 6V13L12 17L20 13V6L12 2Z M12 2V17',
  },
  {
    id: 2, name: 'RAG Systems', tag: 'RAG', color: '#8b5cf6',
    desc: 'Build production-grade Retrieval-Augmented Generation systems that ground LLM outputs in your proprietary knowledge base, dramatically reducing hallucinations and improving factual accuracy.',
    features: ['Vector database integration', 'Hybrid semantic + keyword search', 'Multi-modal retrieval', 'Evaluation & benchmarking'],
    tech: ['LangChain', 'LlamaIndex', 'Pinecone', 'Weaviate', 'ChromaDB'],
    icon: 'M9 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V8l-5-5H9z M13 3v5h5 M9 13h6 M9 17h4',
  },
  {
    id: 3, name: 'LLM Fine-tuning', tag: 'LLM', color: '#ff006e',
    desc: 'Custom-train large language models on your domain-specific datasets to achieve superior performance on your unique tasks, significantly outperforming generic models.',
    features: ['LoRA / QLoRA fine-tuning', 'RLHF & reward modeling', 'Instruction fine-tuning', 'Model quantization & export'],
    tech: ['Transformers', 'PEFT', 'DeepSpeed', 'Axolotl', 'vLLM'],
    icon: 'M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z',
  },
  {
    id: 4, name: 'Web Development', tag: 'Dev', color: '#39ff14',
    desc: 'High-performance, SEO-optimized web applications built with modern frameworks. From SaaS platforms to AI-powered dashboards — we craft digital experiences that convert.',
    features: ['React / Next.js / Vite apps', 'REST & GraphQL APIs', 'Real-time features', 'Cloud-native deployment'],
    tech: ['React', 'Next.js', 'Node.js', 'FastAPI', 'PostgreSQL'],
    icon: 'M8 3H5a2 2 0 00-2 2v3 M21 8V5a2 2 0 00-2-2h-3 M3 16v3a2 2 0 002 2h3 M16 21h3a2 2 0 002-2v-3 M9 9l3 3-3 3 M13 15h3',
  },
  {
    id: 5, name: 'Mobile Apps', tag: 'Mobile', color: '#f59e0b',
    desc: 'Native iOS/Android apps and cross-platform solutions built with Flutter or React Native, integrated with backend AI services for intelligent mobile experiences.',
    features: ['Flutter cross-platform', 'React Native apps', 'AI feature integration', 'App Store deployment'],
    tech: ['Flutter', 'React Native', 'Firebase', 'Stripe', 'RevenueCat'],
    icon: 'M12 18h.01 M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
  },
  {
    id: 6, name: 'ML / DL Models', tag: 'ML', color: '#06b6d4',
    desc: 'Custom machine learning and deep learning solutions — from classical ML pipelines to cutting-edge neural architectures for computer vision, NLP, tabular, and time-series data.',
    features: ['Computer vision models', 'Time-series forecasting', 'Recommendation systems', 'Anomaly detection'],
    tech: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'XGBoost', 'Keras'],
    icon: 'M22 12h-4l-3 9L9 3l-3 9H2',
  },
  {
    id: 7, name: 'NLP Solutions', tag: 'NLP', color: '#ec4899',
    desc: 'Advanced natural language processing pipelines for text classification, named entity recognition, sentiment analysis, machine translation, and custom multilingual models.',
    features: ['Text classification & NER', 'Sentiment analysis', 'Machine translation', 'Bengali & multilingual NLP'],
    tech: ['HuggingFace', 'spaCy', 'BERT', 'T5', 'NLTK'],
    icon: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z',
  },
  {
    id: 8, name: 'MLOps & Infrastructure', tag: 'MLOps', color: '#f97316',
    desc: 'End-to-end ML lifecycle management — from CI/CD pipelines and automated retraining to production monitoring, A/B testing, and cloud-native ML infrastructure.',
    features: ['CI/CD for ML pipelines', 'Model monitoring & drift detection', 'Docker & Kubernetes', 'AWS / GCP / Azure deployments'],
    tech: ['MLflow', 'Docker', 'Kubernetes', 'Airflow', 'Prometheus'],
    icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4',
  },
];

const TECH_STACK = [
  { label: 'Python', color: '#00f5ff' }, { label: 'PyTorch', color: '#f97316' }, { label: 'TensorFlow', color: '#ff7043' },
  { label: 'React', color: '#61dafb' }, { label: 'Next.js', color: '#fff' }, { label: 'Node.js', color: '#39ff14' },
  { label: 'HuggingFace', color: '#f59e0b' }, { label: 'LangChain', color: '#8b5cf6' }, { label: 'FastAPI', color: '#06b6d4' },
  { label: 'Docker', color: '#2496ed' }, { label: 'Kubernetes', color: '#326ce5' }, { label: 'PostgreSQL', color: '#336791' },
  { label: 'OpenAI', color: '#00c58e' }, { label: 'Anthropic', color: '#d4a27f' }, { label: 'AWS', color: '#f59e0b' },
  { label: 'Flutter', color: '#54c5f8' }, { label: 'Pinecone', color: '#8b5cf6' }, { label: 'MLflow', color: '#0194e2' },
];

function PageHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      <NeuralBackground opacity={0.3} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 70% at 50% 0%, rgba(0,245,255,0.06) 0%, transparent 70%)' }} />
      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <nav className="flex justify-center items-center gap-2 text-xs mb-8" style={{ color: '#475569' }}>
          <Link to="/" className="hover:text-[#00f5ff] transition-colors">Home</Link>
          <span>/</span>
          <span style={{ color: '#00f5ff' }}>Services</span>
        </nav>
        <div className="section-label mb-5 mx-auto w-fit">What We Do</div>
        <h1 className="font-display font-black mb-5" style={{ fontSize: 'clamp(2.4rem,5vw,4rem)', color: '#fff', lineHeight: 1.1 }}>
          Our <span className="gradient-text-cyan">Services</span>
        </h1>
        <p className="text-base max-w-2xl mx-auto" style={{ color: '#64748b' }}>
          From ideation to deployment — we deliver end-to-end AI and software solutions that solve real business problems and create lasting value.
        </p>
      </div>
    </section>
  );
}

function ServiceFullCard({ service, index }) {
  const [ref, inView] = useInView();
  const isEven = index % 2 === 0;
  return (
    <div ref={ref}
      className={`grid md:grid-cols-2 gap-10 items-center py-16 reveal ${inView ? 'in-view' : ''}`}
      style={{ borderBottom: '1px solid rgba(0,245,255,0.05)' }}>
      {/* Visual side */}
      <div className={`${!isEven ? 'md:order-last' : ''}`}>
        <div className="rounded-2xl p-10 relative overflow-hidden"
          style={{ background: `radial-gradient(circle at 30% 50%, ${service.color}12 0%, rgba(13,13,36,0.8) 70%)`, border: `1px solid ${service.color}20` }}>
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full" style={{ background: `radial-gradient(circle, ${service.color}10, transparent 70%)` }} />
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
            style={{ background: `${service.color}14`, border: `1px solid ${service.color}30` }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={service.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d={service.icon} />
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {service.features.map(f => (
              <div key={f} className="flex items-start gap-2 text-sm" style={{ color: '#94a3b8' }}>
                <span style={{ color: service.color }}>✓</span>
                {f}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-6">
            {service.tech.map(t => (
              <span key={t} className="text-xs px-2.5 py-1 rounded-full font-mono"
                style={{ background: `${service.color}10`, color: service.color, border: `1px solid ${service.color}25` }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
      {/* Text side */}
      <div>
        <span className="section-label mb-4 inline-flex">{service.tag}</span>
        <h2 className="font-display font-black text-2xl md:text-3xl mb-4 text-white">{service.name}</h2>
        <p className="text-base leading-relaxed mb-8" style={{ color: '#64748b' }}>{service.desc}</p>
        <Link to="/contact" className="btn-primary"
          style={{ borderColor: `${service.color}60`, color: service.color }}>
          Get Started
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Link>
      </div>
    </div>
  );
}

export default function Services() {
  const [techRef, techIn] = useInView();
  return (
    <main>
      <PageHero />
      <section style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto px-6">
          {SERVICES_FULL.map((s, i) => <ServiceFullCard key={s.id} service={s} index={i} />)}
        </div>
      </section>
      {/* Tech stack */}
      <section className="py-24" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div ref={techRef} className={`text-center mb-12 reveal ${techIn ? 'in-view' : ''}`}>
            <h2 className="font-display font-black text-2xl text-white mb-3">Our Technology Stack</h2>
            <p style={{ color: '#64748b' }}>Industry-leading tools and frameworks we use to build your solutions</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {TECH_STACK.map((t, i) => (
              <span key={t.label}
                className={`px-4 py-2 rounded-full text-sm font-mono transition-all duration-300 hover:-translate-y-1 reveal ${techIn ? 'in-view' : ''}`}
                style={{ background: `${t.color}10`, color: t.color, border: `1px solid ${t.color}25`, transitionDelay: `${i * 40}ms` }}>
                {t.label}
              </span>
            ))}
          </div>
        </div>
      </section>
      {/* CTA */}
      <section className="py-24 text-center" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-display font-black text-3xl text-white mb-4">Have a project in mind?</h2>
          <p className="mb-8" style={{ color: '#64748b' }}>Let's discuss how we can help you achieve your goals with the right technology.</p>
          <Link to="/contact" className="btn-filled px-10 py-4 text-base">Start a Project →</Link>
        </div>
      </section>
    </main>
  );
}
