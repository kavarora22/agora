import Link from "next/link";
import { LayoutDashboard, Store, Settings } from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Store, label: "Marketplace", href: "/marketplace" },
];

export default function Sidebar() {
  return (
    <aside className="w-16 bg-surface border-r border-gray-200 flex flex-col items-center py-6 h-full z-10 shrink-0 shadow-sm">
      <div className="flex-1 flex flex-col gap-6 w-full">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            title={item.label}
            className="flex items-center justify-center p-3 text-gray-500 hover:text-primary hover:bg-gray-100 transition-colors relative group w-full"
          >
            <item.icon className="w-5 h-5" strokeWidth={1.5} />
            <div className="absolute left-full ml-2 px-2 py-1 bg-white border border-gray-200 shadow-sm rounded text-xs text-gray-800 opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
              {item.label}
            </div>
          </Link>
        ))}
      </div>
      
      <Link
        href="/settings"
        title="Settings"
        className="flex items-center justify-center p-3 text-gray-500 hover:text-primary hover:bg-gray-100 transition-colors w-full group relative"
      >
        <Settings className="w-5 h-5" strokeWidth={1.5} />
        <div className="absolute left-full ml-2 px-2 py-1 bg-white border border-gray-200 shadow-sm rounded text-xs text-gray-800 opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
          Settings
        </div>
      </Link>
    </aside>
  );
}
