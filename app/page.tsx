import AnimatedBackground from '@/components/AnimatedBackground';
import { resume } from '@/lib/data';

export default function Home() {
  return (
    <main className="min-h-screen text-slate-100 p-8 md:p-24">
      <AnimatedBackground />
      <div className="max-w-4xl mx-auto space-y-24">
        <header>
          <h1 className="text-7xl font-bold tracking-tighter mb-4">{resume.name}</h1>
          <p className="text-2xl text-cyan-400">{resume.title}</p>
          <p className="text-slate-400 mt-6 text-lg leading-relaxed">{resume.summary}</p>
        </header>

        <section>
          <h2 className="text-cyan-500 font-mono mb-8 uppercase tracking-widest">Experience</h2>
          <div className="space-y-8">
            {resume.experience.map((job, i) => (
              <div key={i} className="border-l border-white/20 pl-6 relative">
                <div className="absolute w-2 h-2 bg-cyan-500 rounded-full -left-[4.5px] top-2" />
                <h3 className="text-xl font-bold">{job.role}</h3>
                <p className="text-slate-400">{job.company} • {job.date}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
             <h2 className="text-5xl font-bold text-white mb-2">{resume.achievements[0].metric}</h2>
             <p className="text-slate-400">{resume.achievements[0].detail}</p>
          </div>
          <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
             <h3 className="font-bold mb-4">Core Migrations</h3>
             {resume.migrations.map(m => <div key={m} className="text-sm text-slate-400 mb-1">• {m}</div>)}
          </div>
        </section>
      </div>
    </main>
  );
}
