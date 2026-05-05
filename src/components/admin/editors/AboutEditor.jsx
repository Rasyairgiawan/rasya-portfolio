import { useState } from 'react';
import { useAdmin } from '../../../contexts/AdminContext';

export default function AboutEditor() {
  const { about, setAbout } = useAdmin();
  const [saved, setSaved] = useState(false);

  const update = (key, value) => setAbout(prev => ({ ...prev, [key]: value }));
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 1500); };

  return (
    <div className="max-w-3xl">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Edit <span className="text-cyber-neon">About</span></h2>
        <button onClick={save} className={`px-6 py-2 rounded-xl font-bold text-sm ${saved ? 'bg-green-500 text-white' : 'bg-cyber-neon text-black'}`}>
          {saved ? '✓ Saved!' : 'Save'}
        </button>
      </div>
      <div className="glass-panel p-8 rounded-2xl space-y-4">
        {Object.entries(about).map(([key, val]) => (
          <div key={key}>
            <label className="text-gray-400 text-xs font-mono uppercase mb-1 block">{key}</label>
            {val.length > 60 ? (
              <textarea value={val} onChange={e => update(key, e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white font-mono text-sm focus:border-cyber-neon outline-none min-h-[80px] resize-y" />
            ) : (
              <input value={val} onChange={e => update(key, e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white font-mono text-sm focus:border-cyber-neon outline-none" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}