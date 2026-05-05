import { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import HeroEditor from './editors/HeroEditor';
import AboutEditor from './editors/AboutEditor';
import SkillsEditor from './editors/SkillsEditor';
import ProjectsEditor from './editors/ProjectsEditor';
import TimelineEditor from './editors/TimelineEditor';
import FooterEditor from './editors/FooterEditor';

const sections = [
  { key: 'hero', label: '🏠 Hero' },
  { key: 'about', label: '👤 About' },
  { key: 'skills', label: '⚡ Skills' },
  { key: 'projects', label: '📁 Projects' },
  { key: 'timeline', label: '📅 Timeline' },
  { key: 'footer', label: '📧 Footer' }
];

const editors = {
  hero: HeroEditor,
  about: AboutEditor,
  skills: SkillsEditor,
  projects: ProjectsEditor,
  timeline: TimelineEditor,
  footer: FooterEditor
};

export default function AdminDashboard() {
  const [selected, setSelected] = useState('hero');
  const { logout, resetAll } = useAdmin();
  const EditorComponent = editors[selected];

  return (
    <div className="min-h-screen bg-cyber-bg flex">
      <div className="w-64 bg-black/30 border-r border-white/5 p-6 flex flex-col fixed h-full">
        <h3 className="text-cyber-neon font-mono font-bold text-lg mb-8">&lt;ADMIN /&gt;</h3>
        <nav className="space-y-1 flex-1">
          {sections.map(s => (
            <button key={s.key} onClick={() => setSelected(s.key)}
              className={`w-full text-left px-4 py-3 rounded-xl font-mono text-sm transition-all ${selected === s.key ? 'bg-cyber-neon/20 text-cyber-neon border border-cyber-neon/30' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              {s.label}
            </button>
          ))}
        </nav>
        <div className="space-y-2 pt-6 border-t border-white/5">
          <a href="/" className="block text-center px-4 py-2 bg-white/5 text-gray-400 rounded-xl font-mono text-xs hover:bg-white/10">← View Site</a>
          <button onClick={resetAll} className="w-full px-4 py-2 bg-red-500/10 text-red-400 rounded-xl font-mono text-xs hover:bg-red-500/20">↺ Reset</button>
          <button onClick={logout} className="w-full px-4 py-2 bg-white/5 text-gray-400 rounded-xl font-mono text-xs hover:bg-white/10">🚪 Logout</button>
        </div>
      </div>
      <div className="flex-1 ml-64 p-8 overflow-y-auto min-h-screen">
        <EditorComponent />
      </div>
    </div>
  );
}