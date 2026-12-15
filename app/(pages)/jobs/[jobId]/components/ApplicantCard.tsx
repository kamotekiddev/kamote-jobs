'use client';

import { ArrowUpRight } from 'lucide-react';
import { FullJobApplication } from '@/types/job-application';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import getUserInitials from '@/lib/getUserInitials';
import { dayLabel } from '@/lib/format';
import { cn } from '@/lib/utils';

export type ApplicantStatus = 'applied' | 'interview' | 'hired' | 'rejected';

const avatarTone: Record<ApplicantStatus, string> = {
    applied: 'bg-brand-tint text-brand-dark',
    interview: 'bg-status-interview-bg text-status-interview-fg',
    hired: 'bg-status-hired-bg text-status-hired-fg',
    rejected: 'bg-line-soft text-ink-2',
};

const nextStep: Partial<Record<ApplicantStatus, { label: string; status: ApplicantStatus }>> = {
    applied: { label: 'Move to Interview', status: 'interview' },
    interview: { label: 'Hire', status: 'hired' },
};

type Props = {
    application: FullJobApplication;
    busy: boolean;
    onMove: (application: FullJobApplication, status: ApplicantStatus) => void;
};

const ApplicantCard = ({ application, busy, onMove }: Props) => {
    const status = application.status as ApplicantStatus;
    const next = nextStep[status];
    const name = application.user?.name ?? application.email;

    return (
        <article
            className={cn(
                'flex flex-col gap-2.5 rounded-card border border-line bg-white p-3.5 transition-opacity lg:rounded-tile',
                busy && 'opacity-60'
            )}
        >
            <div className='flex items-center gap-2.5'>
                <Avatar className='h-[38px] w-[38px] lg:h-[34px] lg:w-[34px]'>
                    <AvatarImage src={application.user?.image ?? undefined} alt='' />
                    <AvatarFallback className={cn('text-[13px] font-semibold lg:text-xs', avatarTone[status])}>
                        {getUserInitials(name)}
                    </AvatarFallback>
                </Avatar>
                <div className='min-w-0'>
                    <div className='truncate text-[15px] font-semibold lg:text-sm'>{name}</div>
                    <div className='text-[13px] text-ink-muted lg:text-xs'>
                        Applied {dayLabel(application.createdAt)}
                    </div>
                </div>
            </div>
            {application.caption && (
                <p className='text-sm leading-[1.5] text-ink-2 lg:line-clamp-4 lg:text-[13px] lg:leading-[1.45]'>
                    {application.caption}
                </p>
            )}
            <div className='flex flex-col gap-1 text-[13px] text-ink-muted lg:gap-[3px] lg:text-xs'>
                <a href={`mailto:${application.email}`} className='truncate text-ink-muted no-underline hover:text-ink'>
                    {application.email}
                </a>
                <a href={`tel:${application.contactNo.replace(/\s/g, '')}`} className='text-ink-muted no-underline hover:text-ink'>
                    {application.contactNo}
                </a>
            </div>
            {application.resumeLink ? (
                <a
                    href={application.resumeLink}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center gap-1 self-start text-[13px] font-semibold text-brand no-underline hover:text-brand-dark'
                >
                    Open resume
                    <ArrowUpRight className='h-3.5 w-3.5' aria-hidden='true' />
                </a>
            ) : (
                <span className='text-[13px] text-ink-subtle'>No resume link</span>
            )}
            {next && (
                <div className='grid grid-cols-[1fr_1.6fr] gap-2 lg:flex lg:gap-1.5 lg:border-t lg:border-line-soft lg:pt-2.5'>
                    <button
                        type='button'
                        disabled={busy}
                        onClick={() => onMove(application, 'rejected')}
                        className='order-first h-11 rounded-lg border border-line-strong bg-white text-[15px] font-semibold text-danger hover:bg-danger-tint/40 disabled:opacity-60 lg:order-last lg:h-[34px] lg:rounded-[7px] lg:px-2.5 lg:text-[13px]'
                    >
                        Reject
                    </button>
                    <button
                        type='button'
                        disabled={busy}
                        onClick={() => onMove(application, next.status)}
                        className='h-11 rounded-lg bg-brand text-[15px] font-semibold text-white hover:bg-brand-dark disabled:opacity-60 lg:h-[34px] lg:flex-1 lg:rounded-[7px] lg:text-[13px]'
                    >
                        {next.label}
                    </button>
                </div>
            )}
        </article>
    );
};

export default ApplicantCard;
