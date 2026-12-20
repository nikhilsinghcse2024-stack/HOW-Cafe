import React from 'react';

/** Standard Indian green square-and-dot pure vegetarian mark */
export const VegMark: React.FC<{ size?: 'sm' | 'md'; className?: string }> = ({
  size = 'sm',
  className = '',
}) => {
  const outer = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  const dot = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2';
  return (
    <span
      title="100% Vegetarian"
      aria-label="Vegetarian"
      className={`inline-flex items-center justify-center rounded-[3px] border border-[#2E7D32] dark:border-[#66BB6A] shrink-0 ${outer} ${className}`}
    >
      <span className={`rounded-full bg-[#2E7D32] dark:bg-[#66BB6A] ${dot}`} />
    </span>
  );
};
