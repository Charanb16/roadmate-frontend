import React from 'react';
import { Star } from 'lucide-react';

export function Rating({
  value = 5,
  onChange,
  max = 5,
  size = 'md',
  showCount = false,
  count = 0,
  readonly = false
}) {
  const starSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-5 h-5',
    lg: 'w-7 h-7'
  };

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="flex items-center gap-1">
        {Array.from({ length: max }).map((_, i) => {
          const starVal = i + 1;
          const isFilled = starVal <= value;
          return (
            <button
              key={i}
              type="button"
              disabled={readonly}
              onClick={() => onChange && onChange(starVal)}
              className={`${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110 transition-transform'} text-amber-400 focus:outline-none`}
            >
              <Star
                className={`${starSizes[size] || starSizes.md} ${isFilled ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`}
              />
            </button>
          );
        })}
      </div>
      {showCount && (
        <span className="text-xs font-semibold text-slate-300">
          {Number(value).toFixed(1)} {count > 0 && <span className="text-slate-500 font-normal">({count})</span>}
        </span>
      )}
    </div>
  );
}
