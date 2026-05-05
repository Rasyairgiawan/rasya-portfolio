import { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAdmin();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!login(password)) {
      setError('Wrong password!');
      setTimeout(() => setError(''), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cyber-bg p-6">
      <div className="glass-panel p-10 rounded-3xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-4xl mb-4">🔐</div>
          <h2 className="text-2xl font-bold"><span className="text-cyber-neon">Admin</span> Portal</h2>
          <p className="text-gray-500 font-mono text-xs mt-2">Restricted Access</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyber-neon focus:outline-none transition-all font-mono text-center text-lg tracking-widest"
            placeholder="••••••••••" autoFocus />
          {error && <p className="text-red-400 text-sm text-center font-mono">{error}</p>}
          <button type="submit" className="w-full px-6 py-3 bg-cyber-neon text-cyber-bg rounded-xl font-bold tracking-wider hover:bg-cyber-neon/80 transition-all">🚀 LOGIN</button>
        </form>
        <p className="text-gray-600 text-xs text-center mt-6 font-mono">Default: rasya2026</p>
      </div>
    </div>
  );
}