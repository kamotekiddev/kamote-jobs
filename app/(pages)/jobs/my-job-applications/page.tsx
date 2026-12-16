import { redirect } from 'next/navigation';
import getMyJobApplications from '@/actions/getMyJobApplications';
import getCurrentUser from '@/actions/getCurrentUser';
import EmptyState from '@/components/EmptyState';
import JobApplicationList from './components/JobApplications';

export const metadata = { title: 'My applications' };

const MyJobApplications = async () => {
    const user = await getCurrentUser();
    if (user && user.role === 'recruiter') redirect('/analytics');

    const { jobApplications, error } = await getMyJobApplications();

    if (error)
        return (
            <EmptyState
                title="We couldn't load your applications."
                description='Refresh the page to try again.'
            />
        );

    return (
        <section className='mx-auto flex w-full max-w-[1000px] flex-col gap-3 sm:gap-4'>
            <h1 className='text-title-sm font-bold sm:text-title-lg'>
                My applications
            </h1>
            <JobApplicationList initialJobApplications={jobApplications} />
        </section>
    );
};

export default MyJobApplications;
