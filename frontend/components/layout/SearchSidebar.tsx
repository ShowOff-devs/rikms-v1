'use client';

import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import { Clock3, Layers3, ListFilter, SearchCheck, Settings2, PanelLeftClose, PanelLeftOpen } from 'lucide-react';

type SearchSidebarProps = {
  onCollapseChange?: (collapsed: boolean) => void;
};

type MenuItem = {
  key: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
};

const menuItems: MenuItem[] = [
  { key: 'all-types', label: 'All types', icon: Layers3 },
  { key: 'any-time', label: 'Any time', icon: Clock3 },
  { key: 'advanced', label: 'Advanced Search', icon: SearchCheck },
  { key: 'subject-areas', label: 'Subject areas', icon: ListFilter },
  { key: 'settings', label: 'Settings', icon: Settings2 },
];

export default function SearchSidebar({ onCollapseChange }: SearchSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeKey, setActiveKey] = useState('all-types');

  useEffect(() => {
    onCollapseChange?.(collapsed);
  }, [collapsed, onCollapseChange]);

  return (
    <aside
      className={`fixed left-0 top-0 z-30 h-screen border-r border-slate-200 bg-slate-100/90 backdrop-blur-sm transition-all duration-300 ${collapsed ? 'w-16' : 'w-[220px]'}`}
      aria-label="Search sidebar"
    >
      <div className="flex h-full flex-col justify-between p-3">
        <div>
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            className="mb-4 inline-flex w-full items-center justify-center rounded-md border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeKey === item.key;

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveKey(item.key)}
                  className={`group flex w-full items-center gap-3 rounded-md px-2 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-100'
                      : 'text-slate-700 hover:bg-white hover:text-slate-900'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span className="truncate text-left">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="rounded-md border border-slate-200 bg-white px-2 py-2 text-center text-blue-600">
          <span className="text-sm font-bold tracking-wide">{collapsed ? 'R' : 'RIKMS'}</span>
        </div>
      </div>
    </aside>
  );
}
