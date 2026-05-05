import { useAdmin } from '../../contexts/AdminContext';

export default function AdminToggle() {
  const { isAdmin, logout } = useAdmin();

  if (!isAdmin) return null;

  return (
    <div className="fixed bottom-24 right-8 z-50 flex flex-col gap-3">
      {/* Admin Indicator */}
      <div className="bg-cyber-neon/20 border border-cyber-neon/50 text-cyber-neon text-xs font-mono px-3 py-2 rounded-full backdrop-blur-md">
        ADMIN MODE
      </div>
      
      {/* Edit button - goes to dashboard */}
      <a
        href="/admin"
        className="w-12 h-12 bg-cyber-neon text-cyber-bg rounded-full flex items-center justify-center shadow-lg hover:bg-cyber-neon/80 transition-all hover:scale-110 font-bold"
        title="Admin Dashboard"
      >
        ✎
      </a>
      
      {/* Logout button */}
      <button
        onClick={logout}
        className="w-10 h-10 bg-red-500/20 border border-red-500/50 text-red-400 rounded-full flex items-center justify-center hover:bg-red-500/30 transition-all hover:scale-110 text-sm"
        title="Logout Admin"
      >
        ✕
      </button>
    </div>
  );
}