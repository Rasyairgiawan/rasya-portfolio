import { useState } from 'react';
import { useAdmin } from '../../../contexts/AdminContext';

export default function SkillsEditor() {
  const { skills, setSkills, texts, setTexts } = useAdmin();
  const [saved, setSaved] = useState(false);

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 1500); };

  const addCategory = () => {
    setSkills([...skills, { title: "New Category", icon: "⚡", skills: ["New Skill"] }]);
  };

  const deleteCategory = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const updateCategory = (index, field, value) => {
    const updated = [...skills];
    updated[index] = { ...updated[index], [field]: value };
    setSkills(updated);
  };

  const addSkill = (catIndex) => {
    const updated = [...skills];
    updated[catIndex].skills.push("New Skill");
    setSkills(updated);
  };

  const deleteSkill = (catIndex, skillIndex) => {
    const updated = [...skills];
    updated[catIndex].skills = updated[catIndex].skills.filter((_, i) => i !== skillIndex);
    setSkills(updated);
  };

  const updateSkill = (catIndex, skillIndex, value) => {
    const updated = [...skills];
    updated[catIndex].skills[skillIndex] = value;
    setSkills(updated);
  };

  return (
    <div className="max-w-3xl">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Edit <span className="text-cyber-neon">Skills</span></h2>
        <button onClick={save} className={`px-6 py-2 rounded-xl font-bold text-sm ${saved ? 'bg-green-500 text-white' : 'bg-cyber-neon text-black'}`}>
          {saved ? '✓ Saved!' : 'Save'}
        </button>
      </div>

      {/* Text fields */}
      <div className="glass-panel p-6 rounded-2xl mb-6 space-y-3">
        <h3 className="text-gray-400 font-mono text-xs uppercase mb-2">Section Text</h3>
        {Object.entries(texts).filter(([k]) => k.startsWith('skills')).map(([key, val]) => (
          <div key={key}>
            <label className="text-gray-500 text-xs font-mono">{key}</label>
            <input value={val} onChange={e => setTexts(prev => ({ ...prev, [key]: e.target.value }))}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-sm" />
          </div>
        ))}
      </div>

      {/* Skills Categories */}
      {skills.map((cat, i) => (
        <div key={i} className="glass-panel p-6 rounded-2xl mb-4">
          <div className="flex gap-3 mb-3">
            <input value={cat.icon} onChange={e => updateCategory(i, 'icon', e.target.value)}
              className="w-16 bg-white/5 border border-white/10 rounded-lg px-2 py-2 text-white text-center text-xl" />
            <input value={cat.title} onChange={e => updateCategory(i, 'title', e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono" />
            <button onClick={() => deleteCategory(i)} className="text-red-400 hover:text-red-300 px-2">✕</button>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {cat.skills.map((skill, j) => (
              <div key={j} className="flex items-center gap-1">
                <input value={skill} onChange={e => updateSkill(i, j, e.target.value)}
                  className="w-40 bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-white font-mono text-xs" />
                <button onClick={() => deleteSkill(i, j)} className="text-red-400 text-xs">✕</button>
              </div>
            ))}
          </div>
          <button onClick={() => addSkill(i)} className="text-cyber-neon text-xs font-mono hover:underline">+ Add Skill</button>
        </div>
      ))}
      <button onClick={addCategory} className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-gray-400 font-mono text-sm hover:border-cyber-neon/50 hover:text-cyber-neon transition-all">
        + Add Category
      </button>
    </div>
  );
}