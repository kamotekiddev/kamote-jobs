import Link from 'next/link';
import { redirect } from 'next/navigation';
import { FilePlus2 } from 'lucide-react';
import getAnalytics from '@/actions/getAnalytics';
import getMyJobList from '@/actions/getMyJoblist';
import getCurrentUser from '@/actions/getCurrentUser';
import EmptyState from '@/components/EmptyState';
import { HiringPill } from '@/components/StatusPill';
import { buttonVariants } from '@/components/ui/button';
import { shortDate } from '@/lib/format';
import { cn } from '@/lib/utils';

export const metadata = { title: 'Dashboard' };

const Stat = ({
    label,
    value,
    dot,
    className,
}: {
    label: string;
    value: number;
    dot?: string;
    className?: string;
}) => (
    <div className={cn('px-4 py-4 sm:px-6 sm:py-5', className)}>
        <dt className='flex items-center gap-1.5 text-[13px] text-ink-muted sm:text-sm'>
            {dot && <span className={cn('h-2 w-2 rounded-full', dot)} aria-hidden='true' />}
            {label}
        </dt>
        <dd className='tabular mt-1 text-[26px] font-semibold tracking-[-0.02em] sm:mt-1.5 sm:text-[32px]'>
            {value}
        </dd>
    </div>
);

const Dashboard = async () => {
    const user = await getCurrentUser();
    if (user && user.role !== 'recruiter') redirect('/jobs');

    const [analytics, { jobList: posts = [], error: postsError }] = await Promise.all([
        getAnalytics(),
        getMyJobList(),
    ]);

    if ('error' in analytics)
        return (
            <EmptyState
                title="We couldn't load your dashboard."
                description='Refresh the page to try again.'
            />
        );

    const recent = posts.slice(0, 6);

    return (
        <section className='flex flex-col gap-4 sm:gap-5'>
            <div>
                <h1 className='text-title-sm font-bold sm:text-title-lg'>Dashboard</h1>
                <p className='mt-1 text-sm text-ink-muted sm:text-[15px]'>
                    Everything you have posted on Pasok.
                </p>
            </div>

            <dl
                aria-label='Totals'
                className='grid grid-cols-2 rounded-card border border-line bg-white lg:grid-cols-4'
            >
                <Stat label='Job posts' value={analytics.jobsCount} />
                <Stat
                    label='Hiring'
                    value={analytics.jobsHiringCount}
                    dot='bg-status-hired-dot'
                    className='border-l border-line'
                />
                <Stat
                    label='Closed'
                    value={analytics.jobsNotHiringCount}
                    dot='bg-ink-faint'
                    className='border-t border-line lg:border-l lg:border-t-0'
                />
                <Stat
                    label='Applications received'
                    value={analytics.jobsApplicationsCount}
                    className='border-l border-t border-line lg:border-t-0'
                />
            </dl>

            {postsError ? (
                <EmptyState
                    title="We couldn't load your job posts."
                    description='Refresh the page to try again.'
                />
            ) : posts.length === 0 ? (
                <EmptyState
                    icon={<FilePlus2 className='h-5 w-5' aria-hidden='true' />}
                    title='Post your first job'
                    description='It goes live in Find jobs as soon as you post it.'
                    action={
                        <Link
                            href='/jobs/create'
                            className={cn(buttonVariants({ size: 'md' }), 'no-underline')}
                        >
                            Post a job
                        </Link>
                    }
                />
            ) : (
                <section className='overflow-hidden rounded-card border border-line bg-white'>
                    <div className='flex items-center justify-between border-b border-line px-4 py-3.5 sm:px-5 sm:py-4'>
                        <h2 className='text-base font-semibold sm:text-[17px]'>
                            Your job posts
                        </h2>
                        <Link
                            href='/jobs/owned'
                            className='text-sm font-medium text-brand no-underline hover:text-brand-dark'
                        >
                            View all
                        </Link>
                    </div>

                    {/* Phones: a simple list. */}
                    <ul className='divide-y divide-line-soft md:hidden'>
                        {recent.map((post) => (
                            <li key={post.id}>
                                <Link
                                    href={`/jobs/${post.id}`}
                                    className='flex items-center justify-between gap-3 px-4 py-3.5 no-underline'
                                >
                                    <div className='min-w-0'>
                                        <div className='truncate text-[15px] font-semibold text-ink'>
                                            {post.jobTitle}
                                        </div>
                                        <div className='truncate text-[13px] text-ink-muted'>
                                            {post.location} · {shortDate(post.createdAt)}
                                        </div>
                                    </div>
                                    <HiringPill isHiring={post.isHiring} />
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Desktop: a table. */}
                    <table className='hidden w-full text-sm md:table'>
                        <thead>
                            <tr className='bg-[#F9FAFB] text-left text-[13px] text-ink-muted'>
                                <th className='px-5 py-2.5 font-medium'>Job</th>
                                <th className='px-3 py-2.5 font-medium'>Status</th>
                                <th className='px-3 py-2.5 font-medium'>Workplace</th>
                                <th className='px-3 py-2.5 font-medium'>Type</th>
                                <th className='px-3 py-2.5 font-medium'>Posted</th>
                                <th className='px-5 py-2.5'>
                                    <span className='sr-only'>Actions</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {recent.map((post) => (
                                <tr key={post.id} className='border-t border-line-soft'>
                                    <td className='px-5 py-3.5'>
                                        <Link
                                            href={`/jobs/${post.id}`}
                                            className='font-semibold text-ink no-underline hover:text-brand'
                                        >
                                            {post.jobTitle}
                                        </Link>
                                        <div className='text-[13px] text-ink-muted'>
                                            {post.companyName} · {post.location}
                                        </div>
                                    </td>
                                    <td className='px-3 py-3.5'>
                                        <HiringPill isHiring={post.isHiring} />
                                    </td>
                                    <td className='px-3 py-3.5 text-ink-2'>{post.workplaceType}</td>
                                    <td className='px-3 py-3.5 text-ink-2'>{post.employmentType}</td>
                                    <td className='tabular px-3 py-3.5 text-ink-2'>
                                        {shortDate(post.createdAt)}
                                    </td>
                                    <td className='px-5 py-3.5 text-right'>
                                        <Link
                                            href={`/jobs/${post.id}`}
                                            className='font-semibold text-brand no-underline hover:text-brand-dark'
                                        >
                                            Applicants
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            )}
        </section>
    );
};

export default Dashboard;
