'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  FileText, 
  StickyNote,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/students', label: 'Students', icon: Users },
  { href: '/syllabus', label: 'Syllabus', icon: Calendar },
  { href: '/assignments', label: 'Assignments', icon: FileText },
  { href: '/notes', label: 'Notes', icon: StickyNote },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r bg-gray-50 min-h-[calc(100vh-4rem)]">
      <nav className="space-y-1 p-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center space-x-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-indigo-100 text-indigo-900'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
        
        <div className="pt-4 mt-4 border-t">
          <div className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-500">
            <Sparkles className="h-4 w-4 text-indigo-500" />
            <span>AI Features</span>
          </div>
        </div>
      </nav>
    </aside>
  );
}
