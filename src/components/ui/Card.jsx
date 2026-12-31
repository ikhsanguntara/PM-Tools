export default function Card({ children, className = '', hover = false, glow = false, ...props }) {
  const baseStyles = 'glass-card overflow-hidden';
  const hoverStyles = hover ? 'transition-smooth hover:-translate-y-1 hover:border-text-muted/30 hover:shadow-lg' : '';
  const glowStyles = glow ? 'glow-blue' : '';
  
  return (
    <div className={`${baseStyles} ${hoverStyles} ${glowStyles} ${className}`} {...props}>
      {children}
    </div>
  );
}
