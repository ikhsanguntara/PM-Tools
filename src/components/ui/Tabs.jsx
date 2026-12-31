'use client';

export default function Tabs({ tabs, activeTab, onChange, className = '' }) {
  return (
    <div className={`flex w-full overflow-x-auto custom-scrollbar border-b border-border ${className}`}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`relative flex items-center gap-2 px-4 py-3 text-sm font-medium transition-smooth whitespace-nowrap
              ${isActive ? 'text-accent-orange' : 'text-text-muted hover:text-foreground hover:bg-sidebar/50'}
            `}
          >
            {tab.icon && <span>{tab.icon}</span>}
            {tab.label}
            {isActive && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-orange rounded-t-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}
