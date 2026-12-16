import { cn } from '@/lib/utils';

export type PillKind =
    | 'applied'
    | 'interview'
    | 'hired'
    | 'rejected'
    | 'hiring'
    | 'closed'
    | 'neutral';

const styles: Record<PillKind, string> = {
    applied: 'bg-status-applied-bg text-status-applied-fg',
    interview: 'bg-status-interview-bg text-status-interview-fg',
    hired: 'bg-status-hired-bg text-status-hired-fg',
    rejected: 'bg-status-rejected-bg text-status-rejected-fg',
    hiring: 'bg-status-hired-bg text-status-hired-fg',
    closed: 'bg-line-soft text-ink-muted',
    neutral: 'bg-line-soft text-ink-2',
};

/** User-facing words for each application status. Never show the raw enum. */
export const statusLabel: Record<string, string> = {
    applied: 'Applied',
    interview: 'Interview',
    hired: 'Hired',
    rejected: 'Not selected',
};

export const statusDot: Record<string, string> = {
    applied: 'bg-brand',
    interview: 'bg-status-interview-dot',
    hired: 'bg-status-hired-dot',
    rejected: 'bg-ink-faint',
};

type Props = {
    kind: PillKind;
    children?: React.ReactNode;
    className?: string;
};

const StatusPill = ({ kind, children, className }: Props) => (
    <span
        className={cn(
            'inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-[3px] text-xs font-semibold',
            styles[kind],
            className
        )}
    >
        {children ?? statusLabel[kind] ?? kind}
    </span>
);

export const HiringPill = ({ isHiring }: { isHiring?: boolean }) => (
    <StatusPill kind={isHiring ? 'hiring' : 'closed'}>
        {isHiring ? 'Hiring' : 'Closed'}
    </StatusPill>
);

export default StatusPill;
