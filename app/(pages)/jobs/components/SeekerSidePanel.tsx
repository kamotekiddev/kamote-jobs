import Link from 'next/link';
import StatusPill, { type PillKind } from '@/components/StatusPill';
import { FullJobApplication } from '@/types/job-application';
import { plural } from '@/lib/format';

type Props = {
    applications: FullJobApplication[];
    savedCount: number;
};

/** "Your applications" and saved jobs, beside the list on desktop and under it on phones. */
const SeekerSidePanel = ({ applications, savedCount }: Props) => (
    <aside className='flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start'>
        <section className='rounded-card border border-line bg-white px-5 pb-2 pt-5'>
            <div className='flex items-baseline justify-between'>
                <h2 className='text-[17px] font-semibold'>Your applications</h2>
                {applications.length > 0 && (
                    <Link
                        href='/jobs/my-job-applications'
                        className='text-[13px] font-medium text-brand no-underline hover:text-brand-dark'
                    >
                        View all
                    </Link>
                )}
            </div>
            {applications.length === 0 ? (
                <p className='pb-3 pt-2 text-sm text-ink-muted'>
                    Apply to a job and you can follow it here, from Applied to
                    Hired.
                </p>
            ) : (
                <ul className='mt-1'>
                    {applications.slice(0, 4).map((application) => (
                        <li
                            key={application.id}
                            className='flex items-center justify-between gap-3 border-t border-line-soft py-[13px] first:border-t-0'
                        >
                            <Link
                                href={`/jobs/${application.jobPostId}`}
                                className='min-w-0 no-underline'
                            >
                                <span className='block truncate text-[15px] font-semibold text-ink hover:text-brand'>
                                    {application.jobPost.jobTitle}
                                </span>
                                <span className='block truncate text-[13px] text-ink-muted'>
                                    {application.jobPost.companyName}
                                </span>
                            </Link>
                            <StatusPill kind={application.status as PillKind} />
                        </li>
                    ))}
                </ul>
            )}
        </section>
        <section className='flex items-center justify-between rounded-card border border-line bg-white px-5 py-[18px]'>
            <div>
                <h2 className='text-[15px] font-semibold'>
                    {plural(savedCount, 'saved job')}
                </h2>
                <p className='text-[13px] text-ink-muted'>
                    {savedCount ? 'Apply before they close.' : 'Save jobs to compare them later.'}
                </p>
            </div>
            <Link
                href='/jobs/saved'
                className='text-sm font-semibold text-brand no-underline hover:text-brand-dark'
            >
                Open
            </Link>
        </section>
    </aside>
);

export default SeekerSidePanel;
