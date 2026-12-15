import { cn } from '@/lib/utils';

type Status = 'applied' | 'interview' | 'hired' | 'rejected' | string;

const reachedFor: Record<string, number> = {
    applied: 1,
    interview: 2,
    hired: 3,
    rejected: 1,
};

/** Applied → Interview → Hired, filled to where the application stands. */
export const ApplicationStepper = ({ status }: { status: Status }) => {
    const reached = reachedFor[status] ?? 1;
    const rejected = status === 'rejected';
    const hired = status === 'hired';

    const dot = (i: number) => {
        if (i === 2 && rejected) return 'border-status-rejected-dot bg-status-rejected-dot';
        if (i === 2 && hired) return 'border-status-hired-dot bg-status-hired-dot';
        return i < reached ? 'border-brand bg-brand' : 'border-line-strong bg-white';
    };
    const segment = (i: number) => (reached > i + 1 ? 'bg-brand' : 'bg-line-strong');

    return (
        <div>
            <div className='flex items-center' aria-hidden='true'>
                <span className={cn('h-5 w-5 rounded-full border-2', dot(0))} />
                <span className={cn('h-0.5 flex-1', segment(0))} />
                <span className={cn('h-5 w-5 rounded-full border-2', dot(1))} />
                <span className={cn('h-0.5 flex-1', segment(1))} />
                <span className={cn('h-5 w-5 rounded-full border-2', dot(2))} />
            </div>
            <div className='mt-1.5 grid grid-cols-3 text-xs text-ink-muted'>
                <span>Applied</span>
                <span className='text-center'>Interview</span>
                <span className='text-right'>{rejected ? 'Not selected' : 'Hired'}</span>
            </div>
        </div>
    );
};

/** The compact phone version: three bars. */
export const ApplicationBars = ({ status }: { status: Status }) => {
    const reached = reachedFor[status] ?? 1;
    const bar = (i: number) => {
        if (i === 2 && status === 'hired') return 'bg-status-hired-dot';
        if (i === 2 && status === 'rejected') return 'bg-status-rejected-dot';
        return i < reached ? 'bg-brand' : 'bg-line';
    };
    return (
        <div className='flex gap-1' aria-hidden='true'>
            {[0, 1, 2].map((i) => (
                <span key={i} className={cn('h-1 flex-1 rounded-sm', bar(i))} />
            ))}
        </div>
    );
};
