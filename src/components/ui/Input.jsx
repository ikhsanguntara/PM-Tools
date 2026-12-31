import { forwardRef } from 'react';

const Input = forwardRef(function Input({ label, error, icon, className = '', ...props }, ref) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label className="text-sm font-medium text-text-muted">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          className={`w-full bg-sidebar border ${error ? 'border-danger focus:ring-danger/20' : 'border-border focus:border-accent-blue focus:ring-accent-blue/20'} rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-text-muted/50 transition-smooth focus:outline-none focus:ring-4 ${icon ? 'pl-10' : ''}`}
          {...props}
        />
      </div>
      {error && (
        <p className="text-xs text-danger mt-0.5">{error}</p>
      )}
    </div>
  );
});

export default Input;
