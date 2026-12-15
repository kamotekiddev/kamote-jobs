import { redirect } from 'next/navigation';
import getJobList from '@/actions/getJobsList';
import getMyJobApplications from '@/actions/getMyJobApplications';
import getSavedJobList from '@/actions/getSavedJobList';
import getCurrentUser from '@/actions/getCurrentUser';
import EmptyState from '@/components/EmptyState';
import JobList from './components/JobList';
import SeekerSidePanel from './components/SeekerSidePanel';

export const metadata = { title: 'Find jobs' };

const Jobs = async () => {
    const user = await getCurrentUser();
    if (user && user.role === 'recruiter') redirect('/analytics');

    const [{ jobPosts, error }, { jobApplications = [] }, { jobList: saved = [] }] =
        await Promise.all([getJobList(), getMyJobApplications(), getSavedJobList()]);

    if (error)
        return (
            <EmptyState
                title="We couldn't load jobs."
                description='Refresh the page to try again.'
            />
        );

    return (
        <div className='grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-7'>
            <JobList initialJobListItems={jobPosts} viewerId={user?.id} />
            <SeekerSidePanel
                applications={jobApplications}
                savedCount={saved.length}
            />
        </div>
    );
};

export default Jobs;
