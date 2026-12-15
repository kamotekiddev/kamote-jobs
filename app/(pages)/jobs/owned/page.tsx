import { redirect } from 'next/navigation';
import getMyJobList from '@/actions/getMyJoblist';
import getCurrentUser from '@/actions/getCurrentUser';
import EmptyState from '@/components/EmptyState';
import OwnedJobList from './components/OwnedJobList';

export const metadata = { title: 'My posts' };

const OwnedJobs = async () => {
    const user = await getCurrentUser();
    if (user && user.role !== 'recruiter') redirect('/jobs');

    const { jobList, error } = await getMyJobList();

    if (error)
        return (
            <EmptyState
                title="We couldn't load your posts."
                description='Refresh the page to try again.'
            />
        );

    return (
        <section className='flex flex-col gap-3 sm:gap-4'>
            <OwnedJobList initialJobList={jobList} />
        </section>
    );
};

export default OwnedJobs;
