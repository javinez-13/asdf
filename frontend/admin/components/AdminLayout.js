'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Users, Calendar, LogOut,
  Building2, CalendarDays, FileText, User
} from 'lucide-react';
import Image from 'next/image';
import yangLogo from '../../assets/yanglogo.jpg';
import { getUser, logout } from '../../lib/auth';

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = getUser();
    if (!currentUser || currentUser.role !== 'admin') {
      router.push('/login');
      return;
    }
    setUser(currentUser);
  }, []);

  const handleLogout = () => {
    logout();
  };

  const navItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/logs', label: 'System Logs', icon: Users },
    { href: '/admin/appointments', label: 'Appointments', icon: Calendar },
    { href: '/admin/scheduling', label: 'Scheduling', icon: CalendarDays },
    { href: '/admin/facilities', label: 'Facilities', icon: Building2 },
    { href: '/admin/events', label: 'Events & Content', icon: FileText },
    { href: '/admin/profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-neutral-light flex">
      {/* Sidebar */}
      <aside className="w-72 bg-primary text-white shadow-lg flex-shrink-0 flex flex-col">
        {/* Header Section */}
        <div className="p-6 flex-shrink-0">
          <div className="flex items-center mb-8">
            <Image src={yangLogo} alt="YangConnect HealthPortal logo" className="h-10 w-10 rounded-full object-cover flex-shrink-0" />
            <span className="ml-2 text-xl font-bold whitespace-nowrap">YangConnect HealthPortal</span>
          </div>
        </div>
        
        {/* Navigation Section - Scrollable */}
        <nav className="flex-1 overflow-y-auto py-4 px-4">
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-white/20 text-white font-medium'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  <span className="whitespace-nowrap">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Footer Section - Fixed at Bottom */}
        <div className="p-5 border-t border-white/10 flex-shrink-0">
          <div className="mb-4 text-center">
            <p className="font-semibold whitespace-nowrap">{user?.first_name || 'Admin'} {user?.last_name || 'User'}</p>
            <p className="text-sm text-white/70 whitespace-nowrap">Administrator</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center space-x-2 text-white/80 hover:text-white w-full px-4 py-2.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <LogOut className="h-5 w-5 flex-shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}

