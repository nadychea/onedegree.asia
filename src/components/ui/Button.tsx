import React from 'react';
import { cn } from '../../utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'gold' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  href, 
  children, 
  onClick,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold uppercase tracking-widest rounded-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";
  
  const variants = {
    primary: "bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-900",
    secondary: "bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 focus:ring-slate-200",
    gold: "bg-gold-500 text-white hover:bg-gold-600 focus:ring-gold-500",
    outline: "border border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white focus:ring-slate-900"
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-sm"
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    // We intercept the click to handle it via the parent's routing logic if provided, 
    // but for now we'll rely on the parent passing an onClick handler that changes state.
    // If it's a real link (external), we'd use <a>. 
    // Since we are doing state-based routing, we treat it as a button.
    return (
      <a 
        href="#" 
        onClick={(e) => { e.preventDefault(); onClick?.(); }} 
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
};
