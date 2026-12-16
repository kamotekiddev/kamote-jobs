import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
    title?: string;
    description?: ReactNode;
    icon?: ReactNode;
    action?: ReactNode;
    className?: string;
};

const EmptyState = ({
    title = 'Nothing here yet.',
    description,
    icon,
    action,
    className,
}: Props) => (
    <section
        className={cn(
            'flex flex-col items-start gap-4 rounded-card border border-dashed border-line-strong bg-white/60 p-5 sm:flex-row sm:items-center sm:p-6',
            className
        )}
    >
        {icon && (
            <span className='grid h-11 w-11 shrink-0 place-items-center rounded-[10px] bg-brand-tint text-brand'>
                {icon}
            </span>
        )}
        <div className='flex-1'>
            <p className='text-[15px] font-semibold text-ink'>{title}</p>
            {description && (
                <p className='mt-0.5 text-sm text-ink-muted'>{description}</p>
            )}
        </div>
        {action}
    </section>
);

export default EmptyState;
