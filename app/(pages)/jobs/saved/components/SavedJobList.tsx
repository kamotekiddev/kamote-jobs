'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bookmark } from 'lucide-react';
import { useFetchSavedJobPosts, useSaveUnsavePost } from '@/hooks/useJobPosts';
import { JobPostListItem } from '@/types/jobPost';
import CompanyTile from '@/components/CompanyTile';
import EmptyState from '@/components/EmptyState';
import Loading from '@/components/Loading';
import StatusPill, { type PillKind } from '@/components/StatusPill';
import { Button, buttonVariants } from '@/components/ui/button';
import { plural, shortDate } from '@/lib/format';
import { cn } from '@/lib/utils';

type MyApplication = { jobPostId: string; status: string; createdAt: Date | string };

type Props = {
    initialJobList?: JobPostListItem[];
    myApplications: MyApplication[];
};

const SavedJobList = ({ initialJobList = [], myApplications }: Props) => {
    const router = useRouter();
    const { data: jobs = [], isLoading } = useFetchSavedJobPosts({
        initialData: initialJobList,
        hiringStatus: 'all',
    });
    const unsave = useSaveUnsavePost();

    const remove = (postId: string) =>
        unsave.mutate(
            { action: 'unsave', postId },
            { onSuccess: () => router.refresh() }
        );

    if (isLoading) return <Loading rows={3} />;

    const closedCount = jobs.filter((job) => !job.isHiring).length;
    const applicationFor = (jobId: string) =>
        myApplications.find((a) => a.jobPostId === jobId);

    return (
        <>
            <div className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5'>
                <h1 className='text-title-sm font-bold sm:text-title-lg'>
                    Saved jobs
                </h1>
                {jobs.length > 0 && (
                    <span className='w-full text-sm text-ink-muted sm:w-auto sm:text-ink-subtle'>
                        {plural(jobs.length, 'saved job')}
                        {closedCount > 0 && ` · ${closedCount} no longer hiring`}
                    </span>
                )}
            </div>
            {jobs.map((job) => {
                const application = applicationFor(job.id);
                const removing = unsave.isLoading && unsave.variables?.postId === job.id;
                const pill: { kind: PillKind; label?: string } = application
                    ? { kind: application.status as PillKind }
                    : job.isHiring
                    ? { kind: 'hiring', label: 'Hiring' }
                    : { kind: 'closed', label: 'Closed' };
                const note = application
                    ? `You applied ${shortDate(application.createdAt)}`
                    : job.isHiring
                    ? 'You haven’t applied yet'
                    : 'No longer taking applications';
                const canApply = job.isHiring && !application;

                return (
                    <article
                        key={job.id}
                        className={cn(
                            'grid grid-cols-[40px_minmax(0,1fr)] gap-x-3 gap-y-2.5 rounded-card border border-line bg-white p-3.5 transition-opacity sm:grid-cols-[48px_minmax(0,1fr)_auto] sm:items-center sm:gap-4 sm:px-5 sm:py-[18px]',
                            removing && 'opacity-50'
                        )}
                    >
                        <CompanyTile
                            name={job.companyName}
                            size='sm'
                            muted={!job.isHiring}
                            className='sm:h-12 sm:w-12 sm:rounded-tile sm:text-[15px]'
                        />
                        <div className='min-w-0'>
                            <Link
                                href={`/jobs/${job.id}`}
                                className={cn(
                                    'text-base font-semibold no-underline hover:text-brand sm:text-[17px]',
                                    job.isHiring ? 'text-ink' : 'text-ink-muted'
                                )}
                            >
                                {job.jobTitle}
                            </Link>
                            <p className='mt-0.5 truncate text-[13px] text-ink-muted sm:text-sm'>
                                {job.companyName} · {job.location} · {job.workplaceType}
                            </p>
                            <div className='mt-2 flex flex-wrap items-center gap-2 text-[13px]'>
                                <StatusPill kind={pill.kind}>{pill.label}</StatusPill>
                                <span className='text-ink-muted'>{note}</span>
                            </div>
                        </div>
                        <div className='col-span-2 flex gap-2 sm:col-span-1'>
                            {canApply && (
                                <Link
                                    href={`/jobs/${job.id}?apply=1`}
                                    className={cn(
                                        buttonVariants({ size: 'md' }),
                                        'flex-1 no-underline sm:flex-none'
                                    )}
                                >
                                    Apply
                                </Link>
                            )}
                            <Button
                                variant='outline'
                                size='md'
                                disabled={removing}
                                onClick={() => remove(job.id)}
                                className='flex-1 sm:flex-none'
                                aria-label={`Remove ${job.jobTitle} from saved`}
                            >
                                Remove
                            </Button>
                        </div>
                    </article>
                );
            })}
            <EmptyState
                icon={<Bookmark className='h-5 w-5' strokeWidth={2.2} aria-hidden='true' />}
                className={jobs.length ? 'mt-2' : undefined}
                title={
                    jobs.length
                        ? 'Save more jobs to compare them'
                        : 'Save jobs to compare them later'
                }
                description='Tap Save on any job and it shows up here.'
                action={
                    <Link
                        href='/jobs'
                        className='text-sm font-semibold text-brand no-underline hover:text-brand-dark'
                    >
                        Browse jobs
                    </Link>
                }
            />
        </>
    );
};

export default SavedJobList;
