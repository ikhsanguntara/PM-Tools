export default function Skeleton({ className = '', lines = 1 }) {
  if (lines > 1) {
    return (
      <div className="space-y-3 w-full">
        {Array.from({ length: lines }).map((_, i) => (
          <div 
            key={i} 
            className={`w-full h-4 bg-sidebar rounded-md animate-pulse ${className}`}
            style={{ width: i === lines - 1 ? '70%' : '100%' }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={`bg-sidebar rounded-md animate-pulse ${className}`} />
  );
}
