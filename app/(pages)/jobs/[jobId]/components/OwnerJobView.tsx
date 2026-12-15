'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, MoreHorizontal, Users } from 'lucide-react';
import { FullJobPost } from '@/types/jobPost';
import { FullJobApplication } from '@/types/job-application';
import { useUpdateJobApplication } from '@/hooks/useJobApplication';
import EmptyState from '@/components/EmptyState';
import { HiringPill, statusDot, statusLabel } from '@/components/StatusPill';
import StopHiringDialog from '@/components/StopHiringDialog';
import { buttonVariants } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ToastAction } from '@/components/ui/toast';
import { useToast } from '@/components/ui/use-toast';
import { plural, shortDate } from '@/lib/format';
import { cn } from '@/lib/utils';
import AboutJob from './AboutJob';
import ApplicantCard, { type ApplicantStatus } from './ApplicantCard';

const columns: ApplicantStatus[] = ['applied', 'interview', 'hired', 'rejected'];
const COLUMN_LIMIT = 3;

const movedTitle = (name: string, status: ApplicantStatus) =>
    status === 'hired'
        ? `${name} is hired`
        : status === 'rejected'
        ? `${name} marked Not selected`
        : `${name} moved to ${statusLabel[status]}`;

type Props = { jobPost: FullJobPost };

/** The recruiter's own post: applicants as a board by status. */
const OwnerJobView = ({ jobPost }: Props) => {
    const { toast } = useToast();
    const updateStatus = useUpdateJobApplication<{ status: ApplicantStatus }>();
    const [busyId, setBusyId] = useState<string | null>(null);
    const [stopOpen, setStopOpen] = useState(false);
    const [phoneTab, setPhoneTab] = useState<ApplicantStatus>('applied');
    const [expanded, setExpanded] = useState<Partial<Record<ApplicantStatus, boolean>>>({});

    const applications = [...jobPost.jobApplications].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ) as FullJobApplication[];
    const byStatus = (status: ApplicantStatus) =>
        applications.filter((application) => application.status === status);

    const move = async (application: FullJobApplication, status: ApplicantStatus) => {
        const previous = application.status as ApplicantStatus;
        const name = application.user?.name ?? 'Applicant';
        const ids = { jobId: jobPost.id, applicationId: application.id };
        setBusyId(application.id);
        try {
            await updateStatus.mutateAsync({ ...ids, data: { status } });
            toast({
                title: movedTitle(name, status),
                action: (
                    <ToastAction
                        altText={`Undo: move ${name} back to ${statusLabel[previous]}`}
                        onClick={() => updateStatus.mutate({ ...ids, data: { status: previous } })}
                    >
                        Undo
                    </ToastAction>
                ),
            });
        } catch {
            toast({
                title: `We couldn't update ${name}`,
                description: 'Try again in a moment.',
                variant: 'destructive',
            });
        } finally {
            setBusyId(null);
        }
    };

    const total = applications.length;
    const appliedCount = byStatus('applied').length;

    const stopHiringMenu = jobPost.isHiring && (
        <DropdownMenu>
            <DropdownMenuTrigger
                aria-label='Job actions'
                className='-mr-2 grid h-11 w-11 place-items-center rounded-lg text-ink-2 hover:bg-line-soft md:hidden'
            >
                <MoreHorizontal className='h-[18px] w-[18px]' aria-hidden='true' />
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='w-[200px]'>
                <DropdownMenuItem asChild>
                    <a href='#job-description'>View post</a>
                </DropdownMenuItem>
                <DropdownMenuItem
                    onSelect={() => setStopOpen(true)}
                    className='text-danger focus:bg-danger-tint/60 focus:text-danger'
                >
                    Stop hiring
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );

    return (
        <div className='flex flex-col gap-3 md:gap-4'>
            <div className='flex items-center justify-between'>
                <Link
                    href='/jobs/owned'
                    className='-ml-1 flex items-center gap-1.5 rounded-md px-1 py-1 text-sm font-medium text-ink-muted no-underline hover:text-ink'
                >
                    <ChevronLeft className='h-4 w-4' strokeWidth={2.2} aria-hidden='true' />
                    My posts
                </Link>
                {stopHiringMenu}
            </div>

            <section className='-mx-4 border-b border-line bg-white px-4 pt-1 md:mx-0 md:flex md:items-center md:justify-between md:gap-6 md:rounded-card md:border md:px-6 md:py-5'>
                <div className='min-w-0'>
                    <div className='flex flex-wrap items-center gap-2.5'>
                        <h1 className='text-xl font-bold tracking-[-0.01em] md:text-2xl md:tracking-[-0.02em]'>
                            {jobPost.jobTitle}
                        </h1>
                        <span className='hidden md:inline-flex'>
                            <HiringPill isHiring={jobPost.isHiring} />
                        </span>
                    </div>
                    <p className='mt-1 hidden text-sm text-ink-muted md:block'>
                        {jobPost.companyName} · {jobPost.location} · {jobPost.workplaceType} ·{' '}
                        {jobPost.employmentType} · Posted {shortDate(jobPost.createdAt)} ·{' '}
                        {plural(total, 'applicant')}
                    </p>
                    <div className='mt-1 flex items-center gap-1.5 text-[13px] text-ink-muted md:hidden'>
                        <HiringPill isHiring={jobPost.isHiring} />
                        <span className='truncate'>
                            {jobPost.location} · {plural(total, 'applicant')} since{' '}
                            {shortDate(jobPost.createdAt)}
                        </span>
                    </div>
                    {total > 0 && (
                        <div
                            role='tablist'
                            aria-label='Applicants by status'
                            className='-mx-4 mt-3 flex px-2 md:hidden'
                        >
                            {columns.map((status) => {
                                const selected = phoneTab === status;
                                return (
                                    <button
                                        key={status}
                                        type='button'
                                        role='tab'
                                        aria-selected={selected}
                                        onClick={() => setPhoneTab(status)}
                                        className={cn(
                                            'h-11 flex-auto whitespace-nowrap px-1.5 text-[13px] font-medium',
                                            selected
                                                ? 'text-ink shadow-[inset_0_-2px_0_theme(colors.brand.DEFAULT)]'
                                                : 'text-ink-muted'
                                        )}
                                    >
                                        {statusLabel[status]}{' '}
                                        <span
                                            className={cn(
                                                'tabular text-xs font-semibold',
                                                selected ? 'text-brand' : 'text-ink-subtle'
                                            )}
                                        >
                                            {byStatus(status).length}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
                <div className='hidden shrink-0 gap-2 md:flex'>
                    <a
                        href='#job-description'
                        className={cn(buttonVariants({ variant: 'outline', size: 'md' }), 'no-underline')}
                    >
                        View post
                    </a>
                    {jobPost.isHiring && (
                        <button
                            type='button'
                            onClick={() => setStopOpen(true)}
                            className={cn(
                                buttonVariants({ variant: 'destructive', size: 'md' }),
                                'border-[#FECDCA]'
                            )}
                        >
                            Stop hiring
                        </button>
                    )}
                </div>
            </section>

            {total === 0 ? (
                <EmptyState
                    icon={<Users className='h-5 w-5' aria-hidden='true' />}
                    title='No applicants yet'
                    description={
                        jobPost.isHiring
                            ? 'People who apply show up here, newest first.'
                            : 'Nobody applied before hiring stopped.'
                    }
                />
            ) : (
                <>
                    {/* Phones: one status at a time. */}
                    <div className='flex flex-col gap-3 md:hidden'>
                        {byStatus(phoneTab).length === 0 ? (
                            <p className='py-8 text-center text-sm text-ink-muted'>
                                Nobody at {statusLabel[phoneTab]} yet.
                            </p>
                        ) : (
                            byStatus(phoneTab).map((application) => (
                                <ApplicantCard
                                    key={application.id}
                                    application={application}
                                    busy={busyId === application.id}
                                    onMove={move}
                                />
                            ))
                        )}
                    </div>

                    {/* Tablet and up: the board. */}
                    <div className='hidden items-start gap-3.5 md:grid md:grid-cols-2 lg:grid-cols-4'>
                        {columns.map((status) => {
                            const items = byStatus(status);
                            const shown = expanded[status] ? items : items.slice(0, COLUMN_LIMIT);
                            const hidden = items.length - shown.length;
                            return (
                                <section
                                    key={status}
                                    aria-label={`${statusLabel[status]}, ${items.length}`}
                                    className='flex flex-col gap-2.5 rounded-card bg-[#EEF0F3] p-3'
                                >
                                    <div className='flex items-center justify-between px-1 py-0.5'>
                                        <h2 className='flex items-center gap-2 text-sm font-semibold'>
                                            <span
                                                className={cn(
                                                    'h-2 w-2 rounded-full',
                                                    status === 'rejected' ? 'bg-ink-faint' : statusDot[status]
                                                )}
                                                aria-hidden='true'
                                            />
                                            {statusLabel[status]}
                                        </h2>
                                        <span className='tabular text-[13px] font-semibold text-ink-muted'>
                                            {items.length}
                                        </span>
                                    </div>
                                    {items.length === 0 && (
                                        <p className='px-1 pb-1 text-[13px] text-ink-subtle'>Nobody here yet.</p>
                                    )}
                                    {shown.map((application) => (
                                        <ApplicantCard
                                            key={application.id}
                                            application={application}
                                            busy={busyId === application.id}
                                            onMove={move}
                                        />
                                    ))}
                                    {(hidden > 0 || expanded[status]) && items.length > COLUMN_LIMIT && (
                                        <button
                                            type='button'
                                            onClick={() =>
                                                setExpanded((prev) => ({ ...prev, [status]: !prev[status] }))
                                            }
                                            className='h-[34px] rounded-lg text-[13px] font-semibold text-ink-muted hover:bg-white/70 hover:text-ink'
                                        >
                                            {hidden > 0 ? `Show ${hidden} more` : 'Show fewer'}
                                        </button>
                                    )}
                                </section>
                            );
                        })}
                    </div>
                </>
            )}

            <section id='job-description' className='scroll-mt-24 pt-2'>
                <h2 className='mb-2.5 text-[17px] font-semibold'>Job description</h2>
                <AboutJob content={jobPost.content} />
            </section>

            <StopHiringDialog
                isOpen={stopOpen}
                jobPostId={jobPost.id}
                jobTitle={jobPost.jobTitle}
                appliedCount={appliedCount}
                onClose={() => setStopOpen(false)}
            />
        </div>
    );
};

export default OwnerJobView;
