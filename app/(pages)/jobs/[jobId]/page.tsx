import Link from 'next/link';
import getJobListById from '@/actions/getJobListById';
import EmptyState from '@/components/EmptyState';
import JobPost from './components/JobPost';

type Props = {
    params: {
        jobId: string;
    };
};

export const generateMetadata = async ({ params: { jobId } }: Props) => {
    const { jobPost } = await getJobListById(jobId);
    return { title: jobPost?.jobTitle ?? 'Job not found' };
};

const JobId = async ({ params: { jobId } }: Props) => {
    const { jobPost } = await getJobListById(jobId);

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

    return <JobPost initialJobPost={jobPost} />;
};

export default JobId;
