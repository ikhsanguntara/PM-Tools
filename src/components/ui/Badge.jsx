export default function Badge({ children, variant = 'default', size = 'sm', dot = false, className = '' }) {
  const baseStyles = 'inline-flex items-center font-medium rounded-full border';
  
  const variants = {
    default: 'bg-sidebar text-text-muted border-border',
    success: 'bg-success/10 text-success border-success/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    danger: 'bg-danger/10 text-danger border-danger/20',
    info: 'bg-accent-blue/10 text-accent-blue border-accent-blue/20',
    orange: 'bg-accent-orange/10 text-accent-orange border-accent-orange/20',
  };

  const sizes = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3 py-1 gap-2',
  };

  const dotColors = {
    default: 'bg-text-muted',
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-danger',
    info: 'bg-accent-blue',
    orange: 'bg-accent-orange',
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}>
      {dot && (
        <span className={`rounded-full ${size === 'sm' ? 'w-1 h-1' : 'w-1.5 h-1.5'} ${dotColors[variant]}`}></span>
      )}
      {children}
    </span>
  );
}
