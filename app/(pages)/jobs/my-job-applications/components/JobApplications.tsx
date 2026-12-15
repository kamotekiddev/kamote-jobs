'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { FileText } from 'lucide-react';
import { FullJobApplication } from '@/types/job-application';
import { useFetchMyJobApplications } from '@/hooks/useJobApplication';
import EmptyState from '@/components/EmptyState';
import FilterTabs from '@/components/FilterTabs';
import Loading from '@/components/Loading';
import { statusLabel } from '@/components/StatusPill';
import CancelJobApplicationModal from '@/app/(pages)/jobs/[jobId]/components/CancelJobApplicationModal';
import JobApplicationListItem from './JobApplicationListItem';

type Filter = 'all' | 'applied' | 'interview' | 'hired' | 'rejected';

const filters: Filter[] = ['all', 'applied', 'interview', 'hired', 'rejected'];

type Props = {
    initialJobApplications?: FullJobApplication[];
};

const JobApplicationList = ({ initialJobApplications = [] }: Props) => {
    const [filter, setFilter] = useState<Filter>('all');
    const [withdrawing, setWithdrawing] = useState<FullJobApplication | null>(null);

    // Load everything once and filter here, so every tab can show its count.
    const { data = [], isLoading } = useFetchMyJobApplications({
        status: 'all',
        initialData: initialJobApplications,
    });

    const applications = useMemo(
        () =>
            [...data].sort(
                (a, b) =>
                    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            ),
        [data]
    );

    const tabs = filters
        .map((value) => ({
            value,
            label: value === 'all' ? 'All' : statusLabel[value],
            count:
                value === 'all'
                    ? applications.length
                    : applications.filter((a) => a.status === value).length,
        }))
        .filter((tab) => tab.value === 'all' || tab.count > 0 || tab.value === filter);

    const visible =
        filter === 'all' ? applications : applications.filter((a) => a.status === filter);

    if (isLoading) return <Loading rows={3} />;

    if (applications.length === 0)
        return (
            <EmptyState
                icon={<FileText className='h-5 w-5' aria-hidden='true' />}
                title='You haven’t applied to any jobs yet.'
                description='Apply to a job and follow it here, from Applied to Hired.'
                action={
                    <Link
                        href='/jobs'
                        className='text-sm font-semibold text-brand no-underline hover:text-brand-dark'
                    >
                        Browse jobs
                    </Link>
                }
            />
        );

    return (
        <>
            <FilterTabs
                label='Filter applications by status'
                tabs={tabs}
                value={filter}
                onChange={setFilter}
            />
            <div className='flex flex-col gap-2.5'>
                {visible.map((application) => (
                    <JobApplicationListItem
                        key={application.id}
                        jobApplication={application}
                        onWithdraw={setWithdrawing}
                    />
                ))}
            </div>
            {withdrawing && (
                <CancelJobApplicationModal
                    isOpen
                    jobpostId={withdrawing.jobPostId}
                    applicationId={withdrawing.id}
                    jobTitle={withdrawing.jobPost.jobTitle}
                    companyName={withdrawing.jobPost.companyName}
                    onClose={() => setWithdrawing(null)}
                />
            )}
        </>
    );
};

export default JobApplicationList;
