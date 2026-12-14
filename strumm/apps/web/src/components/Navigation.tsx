"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "web/store/useAuthStore";
import { signOut } from "next-auth/react";
import {
  Home,
  ListMusic,
  Settings,
  LogOut,
  User as UserIcon,
  Search,
  Radio,
  Sparkles,
  Users,
  Tv,
  MessageSquareText,
} from "lucide-react";
import BrandLogo from "web/components/BrandLogo";
import MobileBottomNav from "web/components/MobileBottomNav";
import { useUserAvatar } from "web/lib/useUserAvatar";
import { isNavActive } from "web/lib/routes";

export default function Navigation() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const avatarUrl = useUserAvatar(user);

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Search", href: "/search", icon: Search },
    { label: "Playlists", href: "/playlists", icon: ListMusic },
    { label: "Podcasts", href: "/podcasts", icon: Radio },
    { label: "Circle", href: "/circle", icon: Users },
    { label: "Rooms", href: "/rooms", icon: Tv },
    { label: "Replay", href: "/replay", icon: Sparkles },
    { label: "Profile", href: "/profile", icon: UserIcon },
    { label: "Settings", href: "/settings", icon: Settings },
    { label: "Feedback", href: "/feedback", icon: MessageSquareText },
  ];

  const handleLogout = () => {
    logout();
    signOut();
  };

  const sidebarContent = (
    <>
      <div className="flex-grow overflow-y-auto min-h-0 scrollbar-none">
        <Link href="/" className="flex items-center gap-3 px-6 h-20 border-b border-border">
          <BrandLogo variant="mark" size="sm" priority />
          <span className="font-editorial text-xl font-extrabold tracking-widest uppercase">strumm~</span>
        </Link>

        <nav className="py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = isNavActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-4 px-6 py-3 border-l-2 text-xs tracking-[0.2em] uppercase ${
                  isActive
                    ? "border-primary text-primary bg-surface-elevated"
                    : "border-transparent text-muted hover:text-text hover:bg-surface-elevated"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {user && (
        <div className="p-4 border-t border-border flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={user.displayName}
                loading="lazy"
                decoding="async"
                className="w-9 h-9 object-cover border border-border"
              />
            ) : (
              <div className="w-9 h-9 bg-surface-elevated border border-border flex items-center justify-center">
                <UserIcon className="w-4 h-4 text-accent" />
              </div>
            )}
            <div className="text-left min-w-0">
              <div className="text-xs font-bold text-text truncate leading-tight uppercase tracking-wide">
                {user.displayName}
              </div>
              <div className="text-[10px] text-muted truncate">
                @{user.username}
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="p-2 text-muted hover:text-primary border border-transparent hover:border-border cursor-pointer"
            title="Sign out session"
            aria-label={`Sign out ${user.displayName}`}
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed inset-y-0 left-0 w-64 bg-surface border-r border-border flex-col justify-between z-30">
        {sidebarContent}
      </aside>

      {/* Mobile bottom navigation */}
      <MobileBottomNav />
    </>
  );
}
