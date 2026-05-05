import { useState } from 'react';
import { useAdmin } from '../../../contexts/AdminContext';

export default function ProjectsEditor() {
  const { projects, setProjects, texts, setTexts } = useAdmin();
  const [saved, setSaved] = useState(false);

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 1500); };

  const add = () => {
    setProjects([...projects, { 
      title: "New Project", 
      tech: "Tech", 
      desc: "Description", 
      type: "Type", 
      gradient: "from-cyber-neon to-blue-500",
      codeLink: "https://github.com/Rasyairgiawan",
      demoLink: ""
    }]);
  };

  const del = (i) => setProjects(projects.filter((_, idx) => idx !== i));

  const update = (i, field, value) => {
    const updated = [...projects];
    updated[i] = { ...updated[i], [field]: value };
    setProjects(updated);
  };

  return (
    <div className="max-w-3xl">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Edit <span className="text-cyber-neon">Projects</span></h2>
        <button onClick={save} className={`px-6 py-2 rounded-xl font-bold text-sm ${saved ? 'bg-green-500 text-white' : 'bg-cyber-neon text-black'}`}>
          {saved ? '✓ Saved!' : 'Save'}
        </button>
      </div>

      {/* Section Texts */}
      <div className="glass-panel p-6 rounded-2xl mb-6 space-y-3">
        <h3 className="text-gray-400 font-mono text-xs uppercase mb-2">📝 Section Text</h3>
        {Object.entries(texts).filter(([k]) => k.startsWith('projects')).map(([key, val]) => (
          <div key={key}>
            <label className="text-gray-500 text-xs font-mono">{key}</label>
            <input value={val} onChange={e => setTexts(prev => ({ ...prev, [key]: e.target.value }))}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-sm" />
          </div>
        ))}
      </div>

      {/* Project Cards */}
      <h3 className="text-gray-400 font-mono text-xs uppercase mb-4">📁 Project Items</h3>
      {projects.map((p, i) => (
        <div key={i} className="glass-panel p-6 rounded-2xl mb-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-cyber-neon font-mono text-xs">Project #{i + 1}</span>
            <button onClick={() => del(i)} className="text-red-400 hover:text-red-300 text-sm font-mono">🗑 Delete</button>
          </div>
          
          <div>
            <label className="text-gray-500 text-xs font-mono">Title</label>
            <input value={p.title} onChange={e => update(i, 'title', e.target.value)} placeholder="Project Title"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-sm" />
          </div>
          
          <div>
            <label className="text-gray-500 text-xs font-mono">Tech Stack (comma separated)</label>
            <input value={p.tech} onChange={e => update(i, 'tech', e.target.value)} placeholder="Flutter, Firebase, REST API"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-sm" />
          </div>
          
          <div>
            <label className="text-gray-500 text-xs font-mono">Description</label>
            <textarea value={p.desc} onChange={e => update(i, 'desc', e.target.value)} placeholder="Project description..."
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-sm min-h-[60px] resize-y" />
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-gray-500 text-xs font-mono">Type</label>
              <input value={p.type} onChange={e => update(i, 'type', e.target.value)} placeholder="Mobile App"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-sm" />
            </div>
            <div>
              <label className="text-gray-500 text-xs font-mono">Gradient Class</label>
              <input value={p.gradient} onChange={e => update(i, 'gradient', e.target.value)} placeholder="from-cyber-neon to-blue-500"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-xs" />
            </div>
          </div>
          
          {/* LINK FIELDS - BARU */}
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/5">
            <div>
              <label className="text-gray-500 text-xs font-mono">🔗 Code Link (GitHub)</label>
              <input value={p.codeLink || ''} onChange={e => update(i, 'codeLink', e.target.value)} placeholder="https://github.com/..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-xs" />
            </div>
            <div>
              <label className="text-gray-500 text-xs font-mono">🌐 Live Demo Link</label>
              <input value={p.demoLink || ''} onChange={e => update(i, 'demoLink', e.target.value)} placeholder="https://..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-xs" />
            </div>
          </div>
        </div>
      ))}
      
      <button onClick={add} className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-gray-400 font-mono text-sm hover:border-cyber-neon/50 hover:text-cyber-neon transition-all">
        + Add Project
      </button>
    </div>
  );
}