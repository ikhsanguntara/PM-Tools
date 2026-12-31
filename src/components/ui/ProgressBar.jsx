export default function ProgressBar({ value = 0, max = 100, color = 'orange', size = 'md', showLabel = false, className = '' }) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const sizes = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  const colors = {
    orange: 'bg-gradient-to-r from-accent-orange to-orange-400 shadow-[0_0_10px_rgba(249,115,22,0.4)]',
    blue: 'bg-gradient-to-r from-accent-blue to-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.4)]',
    success: 'bg-gradient-to-r from-success to-green-400 shadow-[0_0_10px_rgba(34,197,94,0.4)]',
    danger: 'bg-gradient-to-r from-danger to-red-400 shadow-[0_0_10px_rgba(239,68,68,0.4)]',
    warning: 'bg-gradient-to-r from-warning to-yellow-400 shadow-[0_0_10px_rgba(234,179,8,0.4)]',
  };

  return (
    <div className={`w-full flex flex-col gap-1 ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center text-xs font-medium">
          <span className="text-text-muted">Progress</span>
          <span className="text-foreground">{percentage.toFixed(1)}%</span>
        </div>
      )}
      <div className={`w-full bg-sidebar rounded-full overflow-hidden border border-border/50 ${sizes[size]}`}>
        <div 
          className={`h-full rounded-full transition-all duration-1000 ease-out ${colors[color]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
