import Link from 'next/link';
import { FullJobApplication } from '@/types/job-application';
import StatusPill, { type PillKind } from '@/components/StatusPill';
import { ApplicationBars, ApplicationStepper } from '@/components/ApplicationProgress';
import { buttonVariants } from '@/components/ui/button';
import { shortDate } from '@/lib/format';
import { cn } from '@/lib/utils';

type Props = {
    jobApplication: FullJobApplication;
    onWithdraw: (application: FullJobApplication) => void;
};

const statusMessage = (application: FullJobApplication) => {
    const company = application.jobPost.companyName;
    switch (application.status) {
        case 'interview':
            return {
                text: `${company} moved you to Interview. Expect them to reach you at ${application.contactNo}.`,
                tone: 'text-ink-2',
            };
        case 'hired':
            return { text: 'You’re hired. Pasok ka!', tone: 'font-medium text-status-hired-fg' };
        case 'rejected':
            return {
                text: `${company} went with other applicants this time.`,
                tone: 'text-status-rejected-fg',
            };
        default:
            return { text: `Sent. ${company} hasn’t reviewed it yet.`, tone: 'text-ink-muted' };
    }
};

const JobApplicationListItem = ({ jobApplication, onWithdraw }: Props) => {
    const { jobPost, status } = jobApplication;
    const message = statusMessage(jobApplication);
    const isOpen = status === 'applied' || status === 'interview';
    const href = `/jobs/${jobApplication.jobPostId}`;

    return (
        <article className='flex flex-col gap-2.5 rounded-card border border-line bg-white p-3.5 md:grid md:grid-cols-[minmax(0,1fr)_240px_auto] md:items-center md:gap-6 md:px-5 md:py-[18px] lg:grid-cols-[minmax(0,1fr)_280px_auto]'>
            <div className='min-w-0'>
                <div className='flex items-start justify-between gap-2.5 md:justify-start md:gap-2.5'>
                    <div className='min-w-0'>
                        <Link
                            href={href}
                            className='text-base font-semibold text-ink no-underline hover:text-brand md:text-[17px]'
                        >
                            {jobPost.jobTitle}
                        </Link>
                        <p className='text-[13px] text-ink-muted md:mt-0.5 md:text-sm'>
                            {jobPost.companyName} · Applied {shortDate(jobApplication.createdAt)}
                        </p>
                    </div>
                    <StatusPill kind={status as PillKind} className='md:mt-1' />
                </div>
                <p className={cn('mt-2 hidden text-sm md:block', message.tone)}>{message.text}</p>
            </div>
            <div className='md:hidden'>
                <ApplicationBars status={status} />
            </div>
            <p className={cn('text-[13px] md:hidden', message.tone)}>{message.text}</p>
            <div className='hidden md:block'>
                <ApplicationStepper status={status} />
            </div>
            <div className='flex gap-2 md:justify-end'>
                <Link
                    href={href}
                    className={cn(
                        buttonVariants({ variant: 'outline', size: 'md' }),
                        'flex-1 no-underline md:flex-none'
                    )}
                >
                    View job
                </Link>
                {isOpen && (
                    <button
                        type='button'
                        onClick={() => onWithdraw(jobApplication)}
                        className={cn(
                            buttonVariants({ variant: 'destructive', size: 'md' }),
                            'flex-1 border-[#FECDCA] md:flex-none'
                        )}
                    >
                        Withdraw
                    </button>
                )}
            </div>
        </article>
    );
};

export default JobApplicationListItem;
