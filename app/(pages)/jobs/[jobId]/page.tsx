import Link from 'next/link';
import getJobListById from '@/actions/getJobListById';
import getCurrentUser from '@/actions/getCurrentUser';
import EmptyState from '@/components/EmptyState';
import JobPost from './components/JobPost';

type Props = {
    params: Promise<{
        jobId: string;
    }>;
};

export const generateMetadata = async (props: Props) => {
    const { jobId } = await props.params;
    const { jobPost } = await getJobListById(jobId);
    return { title: jobPost?.jobTitle ?? 'Job not found' };
};

const JobId = async (props: Props) => {
    const { jobId } = await props.params;

    const user = await getCurrentUser();
    const { jobPost } = await getJobListById(jobId, user?.id);

    if (!jobPost)
        return (
            <EmptyState
                title='This job is no longer here.'
                description='It may have been removed by the recruiter.'
                action={
                    <Link
                        href='/jobs'
                        className='text-sm font-semibold text-brand no-underline'
                    >
                        Back to jobs
                    </Link>
                }
            />
        );

    return <JobPost initialJobPost={jobPost} viewerId={user?.id} viewerRole={user?.role} />;
};

export default JobId;
