'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { FullJobPost } from '@/types/jobPost';
import CompanyTile from '@/components/CompanyTile';
import SaveJobButton from '@/components/SaveJobButton';
import StatusPill, { HiringPill, type PillKind } from '@/components/StatusPill';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import getUserInitials from '@/lib/getUserInitials';
import { longDate, plural, shortDate } from '@/lib/format';
import AboutJob from './AboutJob';
import ApplyToJobModal from './ApplyToJobModal';
import CancelJobApplicationModal from './CancelJobApplicationModal';

type Props = {
    jobPost: FullJobPost;
    viewerId?: string;
    viewerRole?: string | null;
};

/** A job as anyone but its recruiter sees it. Other recruiters get it read-only. */
const SeekerJobView = ({ jobPost, viewerId, viewerRole }: Props) => {
    const isRecruiter = viewerRole === 'recruiter';
    const [applyOpen, setApplyOpen] = useState(false);
    const [withdrawOpen, setWithdrawOpen] = useState(false);
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const isSaved = !!viewerId && jobPost.savedByUserIds.includes(viewerId);
    const myApplication = jobPost.jobApplications.find(
        (application) => !!viewerId && application.userId === viewerId
    );
    const applicantCount = jobPost.applicantCount;
    const canWithdraw =
        myApplication?.status === 'applied' ||
        myApplication?.status === 'interview';

    const applicantsLine = applicantCount
        ? `${plural(applicantCount, 'person has', 'people have')} applied`
        : 'Be the first to apply';

    const contact = jobPost.user;

    // Saved jobs links here with ?apply=1 to open the form straight away.
    const wantsToApply = searchParams.get('apply') === '1';
    useEffect(() => {
        if (!wantsToApply) return;
        if (jobPost.isHiring && !myApplication) setApplyOpen(true);
        router.replace(pathname, { scroll: false });
    }, [wantsToApply, jobPost.isHiring, myApplication, router, pathname]);

    return (
        <>
            <div className='mb-3 flex items-center justify-between md:mb-4'>
                <Link
                    href='/jobs'
                    className='-ml-1 flex items-center gap-1.5 rounded-md px-1 py-1 text-sm font-medium text-ink-muted no-underline hover:text-ink'
                >
                    <ChevronLeft
                        className='h-4 w-4'
                        strokeWidth={2.2}
                        aria-hidden='true'
                    />
                    Back to jobs
                </Link>
                {!isRecruiter && (
                    <SaveJobButton
                        postId={jobPost.id}
                        jobTitle={jobPost.jobTitle}
                        isSaved={isSaved}
                        variant='icon'
                        className='-mr-2 md:hidden'
                    />
                )}
            </div>
            <div className='grid items-start gap-3 md:gap-4 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-x-6'>
                <section className='flex flex-col gap-3 rounded-card border border-line bg-white p-[18px] sm:flex-row sm:gap-5 sm:p-7 lg:col-start-1 lg:row-start-1'>
                    <CompanyTile
                        name={jobPost.companyName}
                        size='md'
                        className='sm:h-16 sm:w-16 sm:rounded-[14px] sm:text-xl'
                    />
                    <div className='min-w-0'>
                        <h1 className='text-title-md font-bold sm:text-[30px] sm:leading-[1.2] sm:tracking-[-0.02em]'>
                            {jobPost.jobTitle}
                        </h1>
                        <p className='mt-1 text-sm text-ink-muted sm:text-base'>
                            {jobPost.companyName} · {jobPost.location} · Posted{' '}
                            {shortDate(jobPost.createdAt)}
                        </p>
                        <div className='mt-3 flex flex-wrap gap-1.5 sm:mt-3.5'>
                            <HiringPill isHiring={jobPost.isHiring} />
                            <StatusPill kind='neutral' className='font-medium'>
                                {jobPost.workplaceType}
                            </StatusPill>
                            <StatusPill kind='neutral' className='font-medium'>
                                {jobPost.employmentType}
                            </StatusPill>
                        </div>
                    </div>
                </section>

                <aside className='flex flex-col gap-3 md:gap-4 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1'>
                    {isRecruiter ? (
                        <section className='hidden flex-col gap-1 rounded-card border border-line bg-white p-5 md:flex'>
                            <p className='text-[15px] font-semibold'>
                                You’re viewing as a recruiter
                            </p>
                            <p className='text-[13px] text-ink-muted'>
                                Only jobseekers can apply. {applicantsLine}.
                            </p>
                        </section>
                    ) : (
                        <section className='hidden flex-col gap-2.5 rounded-card border border-line bg-white p-5 md:flex'>
                            {myApplication ? (
                                <div className='flex flex-col gap-1.5 pb-1'>
                                    <div className='flex items-center justify-between gap-3'>
                                        <span className='text-[15px] font-semibold'>
                                            Your application
                                        </span>
                                        <StatusPill
                                            kind={
                                                myApplication.status as PillKind
                                            }
                                        />
                                    </div>
                                    <p className='text-[13px] text-ink-muted'>
                                        Sent {longDate(myApplication.createdAt)}
                                        .{' '}
                                        <Link
                                            href='/jobs/my-job-applications'
                                            className='font-medium text-brand no-underline hover:text-brand-dark'
                                        >
                                            See all applications
                                        </Link>
                                    </p>
                                </div>
                            ) : jobPost.isHiring ? (
                                <Button
                                    onClick={() => setApplyOpen(true)}
                                    className='h-[46px]'
                                >
                                    Apply now
                                </Button>
                            ) : (
                                <p className='rounded-lg bg-line-soft px-3 py-2.5 text-center text-sm text-ink-muted'>
                                    No longer taking applications
                                </p>
                            )}
                            {canWithdraw && (
                                <Button
                                    variant='destructive'
                                    onClick={() => setWithdrawOpen(true)}
                                >
                                    Withdraw application
                                </Button>
                            )}
                            <SaveJobButton
                                postId={jobPost.id}
                                jobTitle={jobPost.jobTitle}
                                isSaved={isSaved}
                                variant='block'
                            />
                            <p className='mt-1 text-center text-[13px] text-ink-muted'>
                                {applicantsLine}
                            </p>
                        </section>
                    )}

                    <section className='flex items-center gap-3 rounded-card border border-line bg-white px-[18px] py-3.5 md:block md:p-5'>
                        <h2 className='mb-3.5 hidden text-[15px] font-semibold md:block'>
                            Hiring contact
                        </h2>
                        <div className='flex flex-1 items-center gap-3'>
                            <Avatar className='h-10 w-10'>
                                <AvatarImage
                                    src={contact?.image ?? undefined}
                                    alt=''
                                />
                                <AvatarFallback className='bg-[#FDEAD7] text-[#93370D]'>
                                    {getUserInitials(contact?.name ?? '')}
                                </AvatarFallback>
                            </Avatar>
                            <div className='min-w-0 flex-1'>
                                <div className='truncate text-[15px] font-semibold'>
                                    {contact?.name}
                                </div>
                                <div className='text-[13px] text-ink-muted'>
                                    <span className='md:hidden'>
                                        Hiring contact
                                    </span>
                                    <span className='hidden md:inline'>
                                        Posted this job
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className='text-right md:hidden'>
                            <div className='tabular text-[15px] font-semibold'>
                                {applicantCount}
                            </div>
                            <div className='text-[13px] text-ink-muted'>
                                applied
                            </div>
                        </div>
                    </section>

                    <dl className='hidden rounded-card border border-line bg-white px-5 py-2 text-sm lg:block'>
                        {[
                            ['Location', jobPost.location],
                            ['Workplace', jobPost.workplaceType],
                            ['Employment', jobPost.employmentType],
                            ['Posted', longDate(jobPost.createdAt)],
                        ].map(([term, value]) => (
                            <div
                                key={term}
                                className='flex justify-between gap-4 border-t border-line-soft py-2.5 first:border-t-0'
                            >
                                <dt className='text-ink-muted'>{term}</dt>
                                <dd className='text-right font-medium'>
                                    {value}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </aside>

                <AboutJob
                    content={jobPost.content}
                    className='lg:col-start-1 lg:row-start-2'
                />
            </div>

            {/* Phones: the main action pinned to the bottom of the screen. */}
            {!isRecruiter && (
                <div className='fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-line bg-white px-4 pb-[max(20px,env(safe-area-inset-bottom))] pt-3 shadow-sheet md:hidden'>
                    {myApplication ? (
                        <>
                            <div className='min-w-0 flex-1'>
                                <div className='text-[13px] text-ink-muted'>
                                    Your application
                                </div>
                                <StatusPill
                                    kind={myApplication.status as PillKind}
                                    className='mt-0.5'
                                />
                            </div>
                            {canWithdraw && (
                                <Button
                                    variant='destructive'
                                    onClick={() => setWithdrawOpen(true)}
                                    className='h-12'
                                >
                                    Withdraw
                                </Button>
                            )}
                        </>
                    ) : jobPost.isHiring ? (
                        <Button
                            onClick={() => setApplyOpen(true)}
                            className='h-12 flex-1 text-base'
                        >
                            Apply now
                        </Button>
                    ) : (
                        <p className='flex-1 py-3 text-center text-sm text-ink-muted'>
                            No longer taking applications
                        </p>
                    )}
                </div>
            )}

            <ApplyToJobModal
                isOpen={applyOpen}
                jobPost={jobPost}
                onClose={() => setApplyOpen(false)}
            />
            {myApplication && (
                <CancelJobApplicationModal
                    isOpen={withdrawOpen}
                    jobpostId={jobPost.id}
                    applicationId={myApplication.id}
                    jobTitle={jobPost.jobTitle}
                    companyName={jobPost.companyName}
                    onClose={() => setWithdrawOpen(false)}
                />
            )}
        </>
    );
};

export default SeekerJobView;
