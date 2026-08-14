"use client";

import { LogOut, LayoutDashboard, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-matte-black text-ivory flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-r border-white/10 bg-black/20 p-6 flex flex-col">
        <div className="mb-12">
          <h2 className="font-serif text-2xl text-champagne">Admin</h2>
          <p className="text-[10px] uppercase tracking-widest text-ivory/50">The Perspective Story</p>
        </div>

        <nav className="flex-1 space-y-2">
          <Link 
            href="/admin" 
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${pathname === '/admin' ? 'bg-champagne/10 text-champagne' : 'hover:bg-white/5 text-ivory/70 hover:text-ivory'}`}
          >
            <ImageIcon size={18} />
            <span className="text-sm font-medium">Gallery Setup</span>
          </Link>
          <Link 
            href="/" 
            target="_blank"
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors hover:bg-white/5 text-ivory/70 hover:text-ivory`}
          >
            <LayoutDashboard size={18} />
            <span className="text-sm font-medium">View Live Site</span>
          </Link>
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10">
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors w-full text-left text-red-400 hover:bg-red-400/10"
          >
            <LogOut size={18} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
