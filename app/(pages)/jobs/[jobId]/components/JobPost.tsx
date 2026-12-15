'use client';

import { useSession } from 'next-auth/react';
import { useFetchJobpostById } from '@/hooks/useJobPosts';
import { FullJobPost } from '@/types/jobPost';
import SeekerJobView from './SeekerJobView';
import OwnerJobView from './OwnerJobView';

type Props = { initialJobPost: FullJobPost };

const JobPost = ({ initialJobPost }: Props) => {
    const { data: session } = useSession();
    const { data: jobPost = initialJobPost } = useFetchJobpostById({
        id: initialJobPost.id,
        data: initialJobPost,
    });

    const isMyPost = !!session && jobPost.userId === session.user.id;

    return isMyPost ? (
        <OwnerJobView jobPost={jobPost} />
    ) : (
        <SeekerJobView jobPost={jobPost} />
    );
};

export default JobPost;
