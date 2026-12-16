import Link from 'next/link';
import CompanyTile from '@/components/CompanyTile';
import SaveJobButton from '@/components/SaveJobButton';
import StatusPill, { HiringPill } from '@/components/StatusPill';
import { timeAgo } from '@/lib/format';
import { JobPostListItem } from '@/types/jobPost';

type Props = {
    jobPost: JobPostListItem;
    isSaved: boolean;
};

/**
 * One job in the Find jobs list. The whole card opens the job; the save
 * button sits above the card's link.
 */
const JobRow = ({ jobPost, isSaved }: Props) => {
    const ago = timeAgo(jobPost.createdAt);

    return (
        <article className='group relative grid grid-cols-[40px_minmax(0,1fr)_auto] gap-x-3 gap-y-2.5 rounded-card border border-line bg-white p-3.5 transition-[border-color,box-shadow] hover:border-brand-edge hover:shadow-card sm:grid-cols-[48px_minmax(0,1fr)_auto] sm:gap-x-4 sm:gap-y-2 sm:px-[18px] sm:py-4'>
            <CompanyTile
                name={jobPost.companyName}
                size='sm'
                className='col-start-1 row-start-1 sm:row-span-2 sm:h-12 sm:w-12 sm:self-center sm:rounded-tile sm:text-[15px]'
            />
            <div className='col-start-2 row-start-1 min-w-0 sm:self-end'>
                <Link
                    href={`/jobs/${jobPost.id}`}
                    className='text-base font-semibold text-ink no-underline after:absolute after:inset-0 after:rounded-card group-hover:text-brand sm:text-[17px]'
                >
                    {jobPost.jobTitle}
                </Link>
                <p className='mt-0.5 truncate text-[13px] text-ink-muted sm:text-sm'>
                    {jobPost.companyName} · {jobPost.location}
                    <span className='hidden sm:inline' suppressHydrationWarning>
                        {' · '}
                        {ago}
                    </span>
                </p>
            </div>
            <div className='col-span-3 row-start-2 flex items-center gap-1.5 sm:col-span-1 sm:col-start-2 sm:self-start'>
                <StatusPill kind='neutral' className='font-medium'>
                    {jobPost.workplaceType}
                </StatusPill>
                <StatusPill kind='neutral' className='font-medium'>
                    {jobPost.employmentType}
                </StatusPill>
                <span className='hidden sm:inline-flex'>
                    <HiringPill isHiring={jobPost.isHiring} />
                </span>
                {/* Relative times can tick over between server render and hydration. */}
                <span
                    className='ml-auto text-xs font-medium text-ink-subtle sm:hidden'
                    suppressHydrationWarning
                >
                    {ago}
                </span>
            </div>
            <div className='col-start-3 row-start-1 -mr-1.5 -mt-1.5 sm:row-span-2 sm:m-0 sm:self-center'>
                <SaveJobButton
                    postId={jobPost.id}
                    jobTitle={jobPost.jobTitle}
                    isSaved={isSaved}
                    variant='icon'
                    className='sm:hidden'
                />
                <SaveJobButton
                    postId={jobPost.id}
                    jobTitle={jobPost.jobTitle}
                    isSaved={isSaved}
                    className='hidden sm:flex'
                />
            </div>
        </article>
    );
};

export default JobRow;
