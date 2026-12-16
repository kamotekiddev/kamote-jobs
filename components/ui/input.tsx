import * as React from 'react';

import { cn } from '@/lib/utils';

export const fieldClasses =
    'w-full rounded-lg border border-line-strong bg-white px-3.5 text-base text-ink shadow-xs transition-[border-color,box-shadow] placeholder:text-ink-subtle focus-visible:border-brand focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-ring focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:bg-canvas disabled:opacity-70 aria-[invalid=true]:border-danger-edge aria-[invalid=true]:ring-4 aria-[invalid=true]:ring-danger-tint sm:text-[15px]';

export interface InputProps
    extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, ...props }, ref) => {
        return (
            <input
                type={type}
                className={cn(
                    fieldClasses,
                    'flex h-[46px] sm:h-11',
                    className
                )}
                ref={ref}
                {...props}
            />
        );
    }
);
Input.displayName = 'Input';

export { Input };
