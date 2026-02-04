import React from 'react';
import { LayoutDashboard, PieChart, Table, Settings, Box } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', active: true },
        { icon: PieChart, label: 'Analytics', active: false },
        { icon: Table, label: 'Reports', active: false },
        { icon: Box, label: 'Design System', active: false },
        { icon: Settings, label: 'Settings', active: false },
    ];

    return (
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen fixed left-0 top-0 z-10">
            <div className="p-6 flex items-center gap-2 border-b border-gray-100">
                <div className="w-8 h-8 bg-teal rounded-lg flex items-center justify-center text-white font-bold text-lg">
                    P
                </div>
                <span className="font-extrabold text-xl tracking-tight text-neutral-900">Prism</span>
            </div>

            <nav className="flex-1 overflow-y-auto py-6 px-3">
                <div className="space-y-1">
                    {navItems.map((item) => (
                        <button
                            key={item.label}
                            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${item.active
                                    ? 'bg-teal/10 text-teal'
                                    : 'text-neutral-500 hover:bg-gray-50 hover:text-neutral-900'
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </button>
                    ))}
                </div>
            </nav>

            <div className="p-4 border-t border-gray-100">
                <div className="flex items-center gap-3 px-3 py-2">
                    <div className="w-8 h-8 rounded-full bg-gray-200" />
                    <div className="text-xs">
                        <div className="font-bold text-neutral-900">John Doe</div>
                        <div className="text-gray-500">Admin</div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
