'use client';

import { useFetchJobpostById } from '@/hooks/useJobPosts';
import { FullJobPost } from '@/types/jobPost';
import SeekerJobView from './SeekerJobView';
import OwnerJobView from './OwnerJobView';

type Props = { initialJobPost: FullJobPost; viewerId?: string };

const JobPost = ({ initialJobPost, viewerId }: Props) => {
    const { data: jobPost = initialJobPost } = useFetchJobpostById({
        id: initialJobPost.id,
        data: initialJobPost,
    });

    const isMyPost = !!viewerId && jobPost.userId === viewerId;

    return isMyPost ? (
        <OwnerJobView jobPost={jobPost} />
    ) : (
        <SeekerJobView jobPost={jobPost} viewerId={viewerId} />
    );
};

export default JobPost;
