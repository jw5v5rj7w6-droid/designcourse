'use client';

import Link from 'next/link';
import { BookOpen, Bell, User } from 'lucide-react';
import { Button } from './ui/button';

export default function Navbar() {
  return (
    <nav className="border-b bg-white">
      <div className="flex h-16 items-center px-6">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <BookOpen className="h-6 w-6 text-indigo-600" />
          <span className="text-xl font-bold text-gray-900">Design Class Dashboard</span>
        </Link>
        
        <div className="ml-auto flex items-center space-x-4">
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
