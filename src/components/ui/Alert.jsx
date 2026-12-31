'use client';
import { useState } from 'react';
import { AlertCircle, CheckCircle2, Info, XCircle, X } from 'lucide-react';

export default function Alert({ type = 'info', title, children, onClose }) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const types = {
    info: {
      bg: 'bg-accent-blue/10 border-accent-blue/20 text-accent-blue',
      icon: <Info className="w-5 h-5 text-accent-blue" />,
    },
    success: {
      bg: 'bg-success/10 border-success/20 text-success',
      icon: <CheckCircle2 className="w-5 h-5 text-success" />,
    },
    warning: {
      bg: 'bg-warning/10 border-warning/20 text-warning',
      icon: <AlertCircle className="w-5 h-5 text-warning" />,
    },
    error: {
      bg: 'bg-danger/10 border-danger/20 text-danger',
      icon: <XCircle className="w-5 h-5 text-danger" />,
    },
  };

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) onClose();
  };

  const { bg, icon } = types[type] || types.info;

  return (
    <div className={`flex items-start gap-3 p-4 border rounded-xl relative animate-in fade-in slide-in-from-top-2 ${bg}`}>
      <div className="flex-shrink-0 mt-0.5">{icon}</div>
      <div className="flex-1">
        {title && <h3 className="font-semibold text-foreground mb-1">{title}</h3>}
        <div className="text-sm opacity-90">{children}</div>
      </div>
      {(onClose || isVisible) && (
        <button 
          onClick={handleClose}
          className="p-1 rounded-md hover:bg-background/20 transition-smooth"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
