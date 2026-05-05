import { ReactNode } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Home, Search, Heart, User, PlusCircle, Calculator } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

export default function Layout({ children }: { children: ReactNode }) {
  const { user } = useAuth();

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <div className="min-h-screen bg-surface-50 text-slate-800 font-sans pb-20 md:pb-0 md:pl-64">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 h-full w-64 bg-white border-r border-surface-200 p-6 z-30">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-white">
            <Home size={20} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">PropAI</h1>
        </div>

        <nav className="flex flex-col gap-1">
          <NavItem to="/" icon={<Home size={18} />} label="Explore" />
          <NavItem to="/search" icon={<Search size={18} />} label="Search" />
          <NavItem to="/calculator" icon={<Calculator size={18} />} label="Mortgage" />
          {user && (
            <>
              <NavItem to="/favorites" icon={<Heart size={18} />} label="Favorites" />
              <NavItem to="/add-listing" icon={<PlusCircle size={18} />} label="Add Property" />
            </>
          )}
        </nav>

        <div className="mt-auto pt-6 border-t border-surface-200">
          {user ? (
            <div className="flex items-center gap-3">
              <img src={user.photoURL || ''} alt="" className="w-9 h-9 rounded-full border border-surface-200" referrerPolicy="no-referrer" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold truncate">{user.displayName}</p>
                <button onClick={() => signOut(auth)} className="text-[10px] text-slate-500 hover:text-primary transition-colors font-bold uppercase tracking-wider">Sign Out</button>
              </div>
            </div>
          ) : (
            <button 
              onClick={handleLogin}
              className="w-full py-2.5 bg-primary text-white rounded-md text-sm font-semibold hover:opacity-90 transition-all active:scale-95"
            >
              Sign In
            </button>
          )}
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 bg-white border-b border-surface-200 p-4 flex items-center justify-between z-30 h-16">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-white">
            <Home size={18} />
          </div>
          <span className="font-bold tracking-tight">PropAI</span>
        </div>
        {user ? (
          <img src={user.photoURL || ''} alt="" className="w-8 h-8 rounded-full border border-surface-200" referrerPolicy="no-referrer" />
        ) : (
          <button onClick={handleLogin} className="text-sm font-semibold text-primary">Sign In</button>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto p-4 md:p-8">
        {children}
      </main>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-3 flex items-center justify-between z-30">
        <MobileNavItem to="/" icon={<Home size={22} />} />
        <MobileNavItem to="/search" icon={<Search size={22} />} />
        {user && <MobileNavItem to="/add-listing" icon={<PlusCircle size={22} />} />}
        <MobileNavItem to="/calculator" icon={<Calculator size={22} />} />
        <MobileNavItem to="/profile" icon={<User size={22} />} />
      </nav>
    </div>
  );
}

function NavItem({ to, icon, label }: { to: string, icon: any, label: string }) {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => `
        flex items-center gap-3 px-4 py-2 rounded-md transition-all text-sm font-semibold
        ${isActive ? 'bg-surface-100 text-slate-900 border border-surface-200 shadow-sm' : 'text-slate-500 hover:bg-surface-100 hover:text-slate-900'}
      `}
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}

function MobileNavItem({ to, icon }: { to: string, icon: any }) {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => `
        p-2 rounded-md transition-all
        ${isActive ? 'text-primary bg-surface-100' : 'text-slate-400'}
      `}
    >
      {icon}
    </NavLink>
  );
}
