import getErrorMessage from '@/lib/getErrorMessage';
import client from '@/lib/prismadb';
import { applicantUserSelect, publicUserSelect } from '@/lib/userSelect';
import { FullJobPost } from '@/types/jobPost';

/**
 * A job post for `viewerId`. Applicants' details go only to the recruiter
 * who posted it; anyone else gets just their own application and the count.
 */
const getJobListById = async (
    id: string,
    viewerId?: string
): Promise<{ jobPost?: FullJobPost | null; error?: string }> => {
    try {
        const post = await client.jobPost.findUnique({
            where: { id },
            include: {
                user: { select: publicUserSelect },
                _count: { select: { jobApplications: true } },
            },
        });
        if (!post) return { jobPost: null };

        const isOwner = !!viewerId && post.userId === viewerId;
        const jobApplications =
            isOwner || viewerId
                ? await client.jobApplication.findMany({
                      where: { jobPostId: id, ...(isOwner ? {} : { userId: viewerId }) },
                      include: { user: { select: applicantUserSelect } },
                      orderBy: { createdAt: 'desc' },
                  })
                : [];

        const { _count, ...rest } = post;
        return {
            jobPost: { ...rest, jobApplications, applicantCount: _count.jobApplications },
        };
    } catch (error) {
        return { error: getErrorMessage(error) };
    }
};

export default getJobListById;
