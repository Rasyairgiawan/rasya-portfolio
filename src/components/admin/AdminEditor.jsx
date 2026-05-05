import { useState, useEffect } from 'react';
import { useAdmin } from '../../contexts/AdminContext';

export default function AdminEditor({ section, data }) {
  const { updateSection } = useAdmin();
  const [editedData, setEditedData] = useState({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (data) setEditedData({ ...data });
  }, [section, data]);

  const handleChange = (field, value) => {
    setEditedData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    updateSection(section, editedData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!data || Object.keys(editedData).length === 0) {
    return <div className="text-center py-20 text-gray-500 font-mono">Loading editor...</div>;
  }

  const renderField = (key, value) => {
    const label = key.replace(/([A-Z0-9])/g, ' $1').trim().replace(/\b\w/g, l => l.toUpperCase());

    if (typeof value === 'string' && (value.startsWith('[') || value.startsWith('{'))) {
      return (
        <div key={key} className="space-y-3">
          <label className="text-cyber-neon font-mono text-xs uppercase tracking-widest block">
            {label} <span className="text-gray-500">(JSON)</span>
          </label>
          <textarea value={value} onChange={(e) => handleChange(key, e.target.value)}
            className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-gray-300 focus:border-cyber-neon focus:outline-none transition-all font-mono text-xs min-h-[200px] resize-y"
            rows={10} spellCheck={false} />
        </div>
      );
    }

    if (typeof value === 'string' && value.length > 80) {
      return (
        <div key={key} className="space-y-2">
          <label className="text-gray-400 font-mono text-xs uppercase tracking-wider block">{label}</label>
          <textarea value={value} onChange={(e) => handleChange(key, e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyber-neon focus:outline-none transition-all font-mono text-sm min-h-[80px] resize-y" rows={3} />
        </div>
      );
    }

    return (
      <div key={key} className="space-y-2">
        <label className="text-gray-400 font-mono text-xs uppercase tracking-wider block">{label}</label>
        <input type="text" value={value || ''} onChange={(e) => handleChange(key, e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyber-neon focus:outline-none transition-all font-mono text-sm" />
      </div>
    );
  };

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-8 sticky top-0 bg-cyber-bg/80 backdrop-blur-md py-4 z-10">
        <h2 className="text-2xl font-bold">Edit <span className="text-cyber-neon capitalize">{section}</span></h2>
        <button onClick={handleSave}
          className={`px-8 py-3 rounded-xl font-bold tracking-wider transition-all text-sm ${saved ? 'bg-green-500 text-white' : 'bg-cyber-neon text-cyber-bg hover:bg-cyber-neon/80'}`}>
          {saved ? '✓ SAVED!' : '💾 SAVE CHANGES'}
        </button>
      </div>
      <div className="glass-panel p-8 rounded-2xl space-y-6">
        {Object.entries(editedData).map(([key, value]) => renderField(key, value))}
      </div>
    </div>
  );
}