import { useState } from 'react';
import { useAdmin } from '../../../contexts/AdminContext';

export default function TimelineEditor() {
  const { milestones, setMilestones, certifications, setCertifications, texts, setTexts } = useAdmin();
  const [saved, setSaved] = useState(false);

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 1500); };

  const addMilestone = () => {
    setMilestones([...milestones, { year: "2026", title: "New Milestone", desc: "Description", icon: "🎯", color: "from-cyber-neon to-blue-500" }]);
  };

  const delMilestone = (i) => setMilestones(milestones.filter((_, idx) => idx !== i));
  const updateMilestone = (i, field, value) => {
    const updated = [...milestones];
    updated[i] = { ...updated[i], [field]: value };
    setMilestones(updated);
  };

  const addCert = () => setCertifications([...certifications, { title: "New Certification", valid: "" }]);
  const delCert = (i) => setCertifications(certifications.filter((_, idx) => idx !== i));
  const updateCert = (i, field, value) => {
    const updated = [...certifications];
    updated[i] = { ...updated[i], [field]: value };
    setCertifications(updated);
  };

  return (
    <div className="max-w-3xl">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Edit <span className="text-cyber-neon">Timeline</span></h2>
        <button onClick={save} className={`px-6 py-2 rounded-xl font-bold text-sm ${saved ? 'bg-green-500 text-white' : 'bg-cyber-neon text-black'}`}>
          {saved ? '✓ Saved!' : 'Save'}
        </button>
      </div>

      {/* Texts */}
      <div className="glass-panel p-6 rounded-2xl mb-6 space-y-3">
        <h3 className="text-gray-400 font-mono text-xs uppercase mb-2">Section Text</h3>
        {Object.entries(texts).filter(([k]) => k.startsWith('timeline')).map(([key, val]) => (
          <div key={key}><label className="text-gray-500 text-xs font-mono">{key}</label>
            <input value={val} onChange={e => setTexts(prev => ({ ...prev, [key]: e.target.value }))}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-sm" />
          </div>
        ))}
      </div>

      {/* Milestones */}
      <h3 className="text-gray-400 font-mono text-xs uppercase mb-4">Milestones</h3>
      {milestones.map((m, i) => (
        <div key={i} className="glass-panel p-6 rounded-2xl mb-4 space-y-3">
          <div className="flex justify-between">
            <span className="text-cyber-neon font-mono text-xs">#{i + 1}</span>
            <button onClick={() => delMilestone(i)} className="text-red-400 text-sm">Delete</button>
          </div>
          <div className="flex gap-3">
            <input value={m.year} onChange={e => updateMilestone(i, 'year', e.target.value)}
              className="w-24 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-sm" />
            <input value={m.icon} onChange={e => updateMilestone(i, 'icon', e.target.value)}
              className="w-16 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-center" />
            <input value={m.title} onChange={e => updateMilestone(i, 'title', e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-sm" />
          </div>
          <input value={m.desc} onChange={e => updateMilestone(i, 'desc', e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-sm" />
          <input value={m.color} onChange={e => updateMilestone(i, 'color', e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-xs text-gray-400" />
        </div>
      ))}
      <button onClick={addMilestone} className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-gray-400 font-mono text-sm hover:border-cyber-neon/50 hover:text-cyber-neon transition-all mb-8">
        + Add Milestone
      </button>

      {/* Certifications */}
      <h3 className="text-gray-400 font-mono text-xs uppercase mb-4">Certifications</h3>
      {certifications.map((c, i) => (
        <div key={i} className="glass-panel p-4 rounded-2xl mb-3 flex gap-3 items-center">
          <input value={c.title} onChange={e => updateCert(i, 'title', e.target.value)}
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-sm" />
          <input value={c.valid} onChange={e => updateCert(i, 'valid', e.target.value)}
            className="w-40 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-xs" />
          <button onClick={() => delCert(i)} className="text-red-400">✕</button>
        </div>
      ))}
      <button onClick={addCert} className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-gray-400 font-mono text-sm hover:border-cyber-neon/50 hover:text-cyber-neon transition-all">
        + Add Certification
      </button>
    </div>
  );
}