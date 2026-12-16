'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FilePlus2, MoreHorizontal } from 'lucide-react';
import { JobPostListItem } from '@/types/jobPost';
import { useFetchOwnedJobPosts } from '@/hooks/useJobPosts';
import EmptyState from '@/components/EmptyState';
import FilterTabs from '@/components/FilterTabs';
import Loading from '@/components/Loading';
import StatusPill, { HiringPill } from '@/components/StatusPill';
import StopHiringDialog from '@/components/StopHiringDialog';
import { buttonVariants } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { shortDate } from '@/lib/format';
import { cn } from '@/lib/utils';

type Filter = 'all' | 'hiring' | 'closed';
type Props = { initialJobList?: JobPostListItem[] };

const OwnedJobList = ({ initialJobList = [] }: Props) => {
    const [filter, setFilter] = useState<Filter>('all');
    const [stopping, setStopping] = useState<JobPostListItem | null>(null);

    // Load all posts once and filter here, so each tab can show its count.
    const { data: posts = [], isLoading } = useFetchOwnedJobPosts({
        initialData: initialJobList,
        hiringStatus: 'all',
    });

    const hiring = posts.filter((post) => post.isHiring);
    const closed = posts.filter((post) => !post.isHiring);
    const visible = filter === 'hiring' ? hiring : filter === 'closed' ? closed : posts;

    const header = (
        <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
            <h1 className='text-title-sm font-bold sm:text-title-lg'>My posts</h1>
            {posts.length > 0 && (
                <FilterTabs
                    label='Filter posts by hiring status'
                    value={filter}
                    onChange={setFilter}
                    tabs={[
                        { value: 'all', label: 'All', count: posts.length },
                        { value: 'hiring', label: 'Hiring', count: hiring.length },
                        { value: 'closed', label: 'Closed', count: closed.length },
                    ]}
                />
            )}
        </div>
    );

    if (isLoading)
        return (
            <>
                {header}
                <Loading rows={4} />
            </>
        );

    return (
        <>
            {header}
            {posts.length === 0 ? (
                <EmptyState
                    icon={<FilePlus2 className='h-5 w-5' aria-hidden='true' />}
                    title='You haven’t posted a job yet'
                    description='Post one and applicants show up here.'
                    action={
                        <Link
                            href='/jobs/create'
                            className={cn(buttonVariants({ size: 'md' }), 'no-underline')}
                        >
                            Post a job
                        </Link>
                    }
                />
            ) : visible.length === 0 ? (
                <EmptyState
                    title={filter === 'hiring' ? 'No posts are hiring right now.' : 'No closed posts.'}
                />
            ) : (
                <div className='grid gap-2.5 md:grid-cols-2 md:gap-3.5'>
                    {visible.map((post) => (
                        <article
                            key={post.id}
                            className='flex flex-col gap-3 rounded-card border border-line bg-white p-3.5 sm:px-5 sm:py-[18px]'
                        >
                            <div className='flex items-start justify-between gap-3'>
                                <div className='min-w-0'>
                                    <Link
                                        href={`/jobs/${post.id}`}
                                        className={cn(
                                            'text-base font-semibold no-underline hover:text-brand sm:text-[17px]',
                                            post.isHiring ? 'text-ink' : 'text-ink-muted'
                                        )}
                                    >
                                        {post.jobTitle}
                                    </Link>
                                    <p className='mt-0.5 text-[13px] text-ink-muted sm:text-sm'>
                                        {post.location} · Posted {shortDate(post.createdAt)}
                                    </p>
                                </div>
                                <DropdownMenu>
                                    <DropdownMenuTrigger
                                        aria-label={`Actions for ${post.jobTitle}`}
                                        className='grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line-strong text-ink-2 hover:bg-canvas data-[state=open]:border-brand-edge data-[state=open]:bg-brand-tint'
                                    >
                                        <MoreHorizontal className='h-4 w-4' aria-hidden='true' />
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align='end' className='w-[200px]'>
                                        <DropdownMenuItem asChild>
                                            <Link href={`/jobs/${post.id}`}>Open post</Link>
                                        </DropdownMenuItem>
                                        {post.isHiring && (
                                            <DropdownMenuItem
                                                onSelect={() => setStopping(post)}
                                                className='text-danger focus:bg-danger-tint/60 focus:text-danger'
                                            >
                                                Stop hiring
                                            </DropdownMenuItem>
                                        )}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                            <div className='flex flex-wrap items-center gap-1.5'>
                                <HiringPill isHiring={post.isHiring} />
                                <StatusPill kind='neutral' className='font-medium'>
                                    {post.workplaceType}
                                </StatusPill>
                                <StatusPill kind='neutral' className='font-medium'>
                                    {post.employmentType}
                                </StatusPill>
                                <Link
                                    href={`/jobs/${post.id}`}
                                    className='ml-auto text-sm font-semibold text-brand no-underline hover:text-brand-dark'
                                >
                                    View applicants
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            )}
            {stopping && (
                <StopHiringDialog
                    isOpen
                    jobPostId={stopping.id}
                    jobTitle={stopping.jobTitle}
                    onClose={() => setStopping(null)}
                />
            )}
        </>
    );
};

export default OwnedJobList;
