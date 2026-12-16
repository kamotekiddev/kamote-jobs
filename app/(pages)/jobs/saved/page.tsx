import { redirect } from 'next/navigation';
import getSavedJobList from '@/actions/getSavedJobList';
import getMyJobApplications from '@/actions/getMyJobApplications';
import getCurrentUser from '@/actions/getCurrentUser';
import EmptyState from '@/components/EmptyState';
import SavedJobList from './components/SavedJobList';

export const metadata = { title: 'Saved jobs' };

const SavedJobs = async () => {
    const user = await getCurrentUser();
    if (user && user.role === 'recruiter') redirect('/analytics');

    const [{ jobList, error }, { jobApplications = [] }] = await Promise.all([
        getSavedJobList(),
        getMyJobApplications(),
    ]);

    if (error)
        return (
            <EmptyState
                title="We couldn't load your saved jobs."
                description='Refresh the page to try again.'
            />
        );

    return (
        <section className='mx-auto flex w-full max-w-[880px] flex-col gap-3 sm:gap-4'>
            <SavedJobList
                initialJobList={jobList}
                myApplications={jobApplications.map((a) => ({
                    jobPostId: a.jobPostId,
                    status: a.status,
                    createdAt: a.createdAt,
                }))}
            />
        </section>
    );
};

export default SavedJobs;
