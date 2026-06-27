import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Calculator,
  DollarSign,
  Package,
  FileText,
  Link2,
  CreditCard,
  Settings,
  LogOut,
  Bot,
} from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";

const mainMenu = [
  { to: "/dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-5 h-5" />, exact: true },
  { to: "/dashboard/products", label: "Analisis Produk Lanjutan", icon: <Package className="w-5 h-5" /> },
  { to: "/dashboard/pricing", label: "Pricing Analyzer", icon: <DollarSign className="w-5 h-5" /> },
  { to: "/dashboard/roas", label: "Kalkulator ROAS & Iklan", icon: <Calculator className="w-5 h-5" /> },
  { to: "/dashboard/AI", label: "AgenelyzerAi", icon: <Bot className="w-5 h-5" /> },
  { to: "/dashboard/reports", label: "Laporan & Export Data", icon: <FileText className="w-5 h-5" /> },
];

const systemMenu = [
  { to: "/dashboard/upload", label: "Integrasi & Upload Data", icon: <Link2 className="w-5 h-5" /> },
  { to: "/dashboard/subscription", label: "Langganan & Tagihan", icon: <CreditCard className="w-5 h-5" /> },
  { to: "/dashboard/settings", label: "Pengaturan Akun", icon: <Settings className="w-5 h-5" /> },
];

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const isActive = (path: string, exact = false) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 flex flex-col flex-shrink-0 transition-colors duration-300">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-gray-100 dark:border-slate-700">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/logo.png" alt="Agenelyzer Logo" className="w-8 h-8 object-contain" />
            <span className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">AGENELYZER</span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          {/* Menu Utama */}
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest px-3 mb-2">
            Menu Utama
          </p>
          <ul className="space-y-0.5 mb-6">
            {mainMenu.map((item) => (
              <li key={item.to}>
                <NavItem
                  to={item.to}
                  icon={item.icon}
                  label={item.label}
                  active={isActive(item.to, item.exact)}
                />
              </li>
            ))}
          </ul>

          {/* Sistem & Pengaturan */}
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest px-3 mb-2">
            Sistem & Pengaturan
          </p>
          <ul className="space-y-0.5">
            {systemMenu.map((item) => (
              <li key={item.to}>
                <NavItem
                  to={item.to}
                  icon={item.icon}
                  label={item.label}
                  active={isActive(item.to)}
                />
              </li>
            ))}
          </ul>
        </nav>

        {/* User & Logout */}
        <div className="px-3 py-4 border-t border-gray-100 dark:border-slate-700">
          <div className="px-3 mb-4">
            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
              {user?.displayName || "Pengguna"}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
              {user?.email}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-700 dark:hover:text-gray-200 transition-colors text-sm"
          >
            <LogOut className="w-5 h-5" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

function NavItem({ to, icon, label, active }: { to: string; icon: React.ReactNode; label: string; active: boolean }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
        active
          ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-semibold"
          : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-900 dark:hover:text-gray-200"
      }`}
    >
      <span className={active ? "text-blue-600 dark:text-blue-400" : "text-gray-400 dark:text-gray-500"}>{icon}</span>
      <span>{label}</span>
    </Link>
  );
}
