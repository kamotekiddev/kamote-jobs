import { cn } from '@/lib/utils';

type Props = { rows?: number; className?: string };

/** Placeholder rows shaped like the list that is loading. */
const Loading = ({ rows = 3, className }: Props) => (
    <div
        role='status'
        aria-label='Loading'
        className={cn('flex flex-col gap-2.5', className)}
    >
        {Array.from({ length: rows }).map((_, i) => (
            <div
                key={i}
                className='flex items-center gap-4 rounded-card border border-line bg-white p-4'
            >
                <div className='h-12 w-12 shrink-0 animate-pulse rounded-tile bg-line-soft' />
                <div className='flex-1 space-y-2'>
                    <div className='h-4 w-2/5 animate-pulse rounded bg-line-soft' />
                    <div className='h-3 w-3/5 animate-pulse rounded bg-line-soft' />
                </div>
            </div>
        ))}
    </div>
);

export default Loading;
