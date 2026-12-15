import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
    'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60',
    {
        variants: {
            variant: {
                default: 'bg-brand text-white hover:bg-brand-dark',
                outline:
                    'border border-line-strong bg-white text-ink-2 shadow-xs hover:bg-canvas hover:text-ink',
                secondary:
                    'border border-line-strong bg-white text-ink-2 shadow-xs hover:bg-canvas hover:text-ink',
                destructive:
                    'border border-line-strong bg-white text-danger shadow-xs hover:border-danger/40 hover:bg-danger-tint/50',
                ghost: 'text-ink-muted hover:bg-line-soft hover:text-ink',
                link: 'h-auto px-0 text-brand underline-offset-4 hover:underline',
                tint: 'bg-brand-tint text-brand-dark hover:bg-brand-ring/70',
            },
            size: {
                default: 'h-11 px-4 text-[15px]',
                sm: 'h-9 px-3 text-sm',
                md: 'h-10 px-3.5 text-sm',
                lg: 'h-12 px-5 text-base',
                icon: 'h-11 w-11',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    }
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : 'button';
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
