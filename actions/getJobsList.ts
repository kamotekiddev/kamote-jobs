import getErrorMessage from '@/lib/getErrorMessage';
import getCurrentUser from './getCurrentUser';
import client from '@/lib/prismadb';
import { publicUserSelect } from '@/lib/userSelect';

const getJobList = async () => {
    try {
        const user = await getCurrentUser();
        if (!user) throw new Error('Unauthorized');

        const jobPosts = await client.jobPost.findMany({
            where: { NOT: { userId: user.id }, isHiring: true },
            include: {
                user: { select: publicUserSelect },
            },
            orderBy: { createdAt: 'desc' },
        });
        return { jobPosts };
    } catch (error) {
        return { error: getErrorMessage(error) };
    }
};

export default getJobList;
