'use client';

import { useFetchJobpostById } from '@/hooks/useJobPosts';
import { FullJobPost } from '@/types/jobPost';
import SeekerJobView from './SeekerJobView';
import OwnerJobView from './OwnerJobView';

type Props = { initialJobPost: FullJobPost; viewerId?: string; viewerRole?: string | null };

const JobPost = ({ initialJobPost, viewerId, viewerRole }: Props) => {
    const { data: jobPost = initialJobPost } = useFetchJobpostById({
        id: initialJobPost.id,
        data: initialJobPost,
    });

    const isMyPost = !!viewerId && jobPost.userId === viewerId;

    return isMyPost ? (
        <OwnerJobView jobPost={jobPost} />
    ) : (
        <SeekerJobView jobPost={jobPost} viewerId={viewerId} viewerRole={viewerRole} />
    );
};

export default JobPost;
