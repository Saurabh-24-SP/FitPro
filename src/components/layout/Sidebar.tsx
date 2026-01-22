import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Dumbbell, 
  Apple, 
  ClipboardList,
  Settings,
  LogOut,
  Menu,
  X,
  Activity,
  Zap
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getMemberById } from '@/lib/storage';
import { Member } from '@/types';
import { cn } from '@/lib/utils';

const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [member, setMember] = useState<Member | null>(null);
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (user?.memberId) {
      const memberData = getMemberById(user.memberId);
      setMember(memberData || null);
    }
  }, [user]);

  // Admin menu items
  const adminMenuItems = [
    { icon: Settings, label: 'Admin Panel', path: '/admin' },
    { icon: Users, label: 'Members', path: '/members' },
    { icon: Activity, label: 'Fitness Tracker', path: '/fitness-tracker' },
    { icon: Apple, label: 'Diet Plans', path: '/diet-plans' },
    { icon: ClipboardList, label: 'Training Plans', path: '/training-plans' },
  ];

  // Member menu items
  const memberMenuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/member-dashboard' },
    { icon: Activity, label: 'Fitness Tracker', path: '/fitness-tracker' },
    { icon: Apple, label: 'Diet Plans', path: '/diet-plans' },
    { icon: ClipboardList, label: 'Training Plans', path: '/training-plans' },
  ];

  const menuItems = isAdmin ? adminMenuItems : memberMenuItems;

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-card/80 backdrop-blur-xl border border-border/50 lg:hidden"
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full bg-black/20 backdrop-blur-md border-r border-primary/20 z-40 transition-all duration-300",
          isCollapsed ? "w-20" : "w-64",
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-border">
            {!isCollapsed ? (
              <svg width="180" height="65" viewBox="0 0 180 65" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="muscleSidebarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(142, 76%, 50%)" />
                    <stop offset="100%" stopColor="hsl(187, 92%, 55%)" />
                  </linearGradient>
                </defs>

                {/* Arm / Muscle Icon */}
                <path d="M20 40
                         C12 28, 20 15, 36 18
                         C47 20, 50 33, 44 40
                         L55 44
                         C61 47, 64 54, 58 58
                         C47 61, 31 58, 24 51
                         Z"
                      fill="url(#muscleSidebarGrad)" />

                {/* Text */}
                <text x="70" y="42"
                      fontFamily="Poppins, Arial, sans-serif"
                      fontSize="26"
                      fontWeight="800"
                      fill="url(#muscleSidebarGrad)">
                  FitPro
                </text>

                {/* Tagline */}
                <text x="72" y="56"
                      fontFamily="Poppins, Arial, sans-serif"
                      fontSize="9"
                      fill="#9CA3AF">
                  Gym Management
                </text>
              </svg>
            ) : (
              <div className="flex justify-center">
                <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="muscleSidebarGradCollapsed" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="hsl(142, 76%, 50%)" />
                      <stop offset="100%" stopColor="hsl(187, 92%, 55%)" />
                    </linearGradient>
                  </defs>
                  <path d="M10 24
                           C6 17, 10 8, 20 10
                           C26 11, 28 19, 25 24
                           L30 26
                           C34 28, 36 32, 32 35
                           C26 37, 17 35, 13 30
                           Z"
                        fill="url(#muscleSidebarGradCollapsed)" />
                </svg>
              </div>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileOpen(false)}
                className={cn(
                  "sidebar-link",
                  isActive(item.path) && "active"
                )}
              >
                <item.icon size={20} />
                {!isCollapsed && <span>{item.label}</span>}
              </NavLink>
            ))}
          </nav>

          {/* User Section */}
          <div className="p-4 border-t border-border">
            <div className={cn(
              "flex items-center gap-3 p-3 rounded-lg bg-secondary/50",
              isCollapsed && "justify-center"
            )}>
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border-2 border-primary/50">
                {member?.avatar ? (
                  <img src={member.avatar} alt={user?.name || 'User'} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-primary font-semibold">
                    {user?.name?.charAt(0) || 'U'}
                  </span>
                )}
              </div>
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{user?.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
                </div>
              )}
            </div>
            
            <button
              onClick={logout}
              className={cn(
                "sidebar-link mt-2 w-full text-destructive hover:bg-destructive/10",
                isCollapsed && "justify-center"
              )}
            >
              <LogOut size={20} />
              {!isCollapsed && <span>Logout</span>}
            </button>
          </div>

          {/* Collapse Button */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex items-center justify-center p-3 border-t border-border text-muted-foreground hover:text-foreground transition-colors"
          >
            <Menu size={20} className={cn(isCollapsed && "rotate-180")} />
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
