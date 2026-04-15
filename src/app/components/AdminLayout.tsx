import { useEffect, useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router';
import { Button } from './ui/button';
import { 
  LayoutDashboard, 
  Building2, 
  Package, 
  Users, 
  FileText, 
  QrCode, 
  LogOut,
  Anchor
} from 'lucide-react';

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Check authentication
    const isAuthenticated = localStorage.getItem('isAdminAuthenticated');
    if (!isAuthenticated) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdminAuthenticated');
    navigate('/');
  };

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/dashboard/offices', label: 'Offices', icon: Building2 },
    { path: '/admin/dashboard/inventory', label: 'Inventory', icon: Package },
    { path: '/admin/dashboard/users', label: 'Users', icon: Users },
    { path: '/admin/dashboard/reports', label: 'Reports', icon: FileText },
    { path: '/admin/dashboard/qr-generator', label: 'QR Generator', icon: QrCode },
  ];

  const isActive = (path: string) => {
    if (path === '/admin/dashboard') {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background">
      {/* Mobile top nav */}
      <div className="lg:hidden bg-sidebar text-sidebar-foreground border-b border-sidebar-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Anchor className="w-8 h-8" />
            <div>
              <h1 className="text-lg">MPCF-LC</h1>
              <p className="text-xs opacity-75">Admin Portal</p>
            </div>
          </div>
          <Button
            variant="ghost"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="text-sidebar-foreground"
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </Button>
        </div>
        {mobileMenuOpen && (
          <nav className="p-4 space-y-1 border-t border-sidebar-border">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.path}
                  variant={isActive(item.path) ? 'default' : 'ghost'}
                  className={`w-full justify-start ${
                    isActive(item.path)
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent'
                  }`}
                  onClick={() => {
                    navigate(item.path);
                    setMobileMenuOpen(false);
                  }}
                >
                  <Icon className="w-4 h-4 mr-3" />
                  {item.label}
                </Button>
              );
            })}
            <Button
              variant="ghost"
              className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
              onClick={() => {
                handleLogout();
                setMobileMenuOpen(false);
              }}
            >
              <LogOut className="w-4 h-4 mr-3" />
              Logout
            </Button>
          </nav>
        )}
      </div>

      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 bg-sidebar text-sidebar-foreground flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <Anchor className="w-8 h-8" />
            <div>
              <h1 className="text-lg">MPCF-LC</h1>
              <p className="text-xs opacity-75">Admin Portal</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.path}
                variant={isActive(item.path) ? 'default' : 'ghost'}
                className={`w-full justify-start ${
                  isActive(item.path)
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent'
                }`}
                onClick={() => navigate(item.path)}
              >
                <Icon className="w-4 h-4 mr-3" />
                {item.label}
              </Button>
            );
          })}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-sidebar-border">
          <div className="mb-3 text-sm">
            <p className="opacity-75">Logged in as:</p>
            <p className="truncate">admin@mpcf-lc.edu</p>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-3" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
