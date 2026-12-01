import { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Home,
  Info,
  Sparkles,
  FolderKanban,
  Images,
  MessageSquareQuote,
  Inbox,
  HelpCircle,
  Menu as MenuIcon,
  Search,
  Settings,
  KeyRound,
  LogOut,
  ExternalLink,
  RotateCcw,
  X,
} from 'lucide-react';
import NHDLogo from '../../components/brand/NHDLogo';
import { useAuth } from '../../context/AuthContext';
import { useSite } from '../../context/SiteContext';
import { useToast } from '../../context/ToastContext';
import { adminApi } from '../../services/api';
import { localStore } from '../../data/localStore';

const NAV_LINKS = [
  { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Homepage', to: '/admin/homepage', icon: Home },
  { label: 'About Us', to: '/admin/about', icon: Info },
  { label: 'Services', to: '/admin/services', icon: Sparkles },
  { label: 'Projects', to: '/admin/projects', icon: FolderKanban },
  { label: 'Gallery', to: '/admin/gallery', icon: Images },
  { label: 'Testimonials', to: '/admin/testimonials', icon: MessageSquareQuote },
  { label: 'Enquiries', to: '/admin/enquiries', icon: Inbox },
  { label: 'FAQ', to: '/admin/faqs', icon: HelpCircle },
  { label: 'Navigation', to: '/admin/navigation', icon: MenuIcon },
  { label: 'SEO Settings', to: '/admin/seo', icon: Search },
  { label: 'Website Settings', to: '/admin/settings', icon: Settings },
  { label: 'Change Password', to: '/admin/password', icon: KeyRound },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const { refreshBootstrap } = useSite();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isLocalMode = adminApi.isLocalMode();

  const handleLogout = async () => {
    await logout();
    showToast('Signed out from Admin Studio.');
    navigate('/admin/login');
  };

  const handleResetDemo = () => {
    localStore.resetToDefaults();
    refreshBootstrap();
    showToast('Studio demo data restored to defaults.');
    window.location.reload();
  };

  const sidebarBody = (
    <div className="h-full flex flex-col bg-[#4A1026] text-[#F8F5EF]">
      <div className="p-5 border-b border-[#C5A15B]/25 flex items-center justify-between">
        <Link to="/admin/dashboard">
          <NHDLogo tone="light" size="sm" showMarathi={false} />
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 text-[#E8D7B5]"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-5 py-3 bg-[#2F0817]/60 border-b border-[#C5A15B]/20 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#C5A15B]">Owner CMS</p>
          <p className="text-xs font-medium text-[#E8D7B5] truncate">{admin?.name || 'Owner'}</p>
        </div>
        {isLocalMode && (
          <span className="px-2 py-0.5 rounded-full text-[9px] uppercase tracking-wider bg-[#C5A15B]/20 text-[#E8D7B5] border border-[#C5A15B]/40 shrink-0">
            Local
          </span>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-1">
        {NAV_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 text-xs tracking-wide rounded-lg transition-colors ${
                  isActive
                    ? 'bg-[#C5A15B] text-[#171514] font-semibold'
                    : 'text-[#E8D7B5]/85 hover:bg-[#681C35] hover:text-white'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-[#C5A15B]/25 space-y-1.5">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between px-3.5 py-2 text-xs text-[#E8D7B5] hover:bg-[#681C35] rounded-lg transition-colors"
        >
          <span>View Public Website</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#C5A15B]" />
        </a>
        {isLocalMode && (
          <button
            type="button"
            onClick={handleResetDemo}
            className="w-full flex items-center gap-3 px-3.5 py-2 text-xs text-[#E8D7B5]/80 hover:bg-[#681C35] rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#C5A15B]" />
            <span>Reset Studio Data</span>
          </button>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 text-xs text-[#D9A7A5] hover:bg-[#2F0817] rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#171514] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarBody}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative w-64 max-w-full h-full z-10">{sidebarBody}</div>
        </div>
      )}

      {/* Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="lg:hidden sticky top-0 z-30 bg-[#FDFBF7] border-b border-[#E8D7B5] px-4 py-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-2 border border-[#E8D7B5] text-[#4A1026]"
            aria-label="Open menu"
          >
            <MenuIcon className="w-5 h-5" />
          </button>
          <span className="font-display text-lg text-[#4A1026] font-semibold">
            NHD Admin Studio
          </span>
          <a href="/" target="_blank" rel="noreferrer" className="text-xs text-[#681C35]">
            Live Site
          </a>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-[1400px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
