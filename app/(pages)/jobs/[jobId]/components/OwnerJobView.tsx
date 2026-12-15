'use client';

import { FullJobPost } from '@/types/jobPost';
import AboutJob from './AboutJob';
import JobApplicationList from './JobApplicationList';

type Props = { jobPost: FullJobPost };

const OwnerJobView = ({ jobPost }: Props) => (
    <div className='flex flex-col gap-4'>
        <h1 className='text-title-md font-bold'>{jobPost.jobTitle}</h1>
        <JobApplicationList jobPost={jobPost} />
        <AboutJob content={jobPost.content} />
    </div>
);

export default OwnerJobView;
