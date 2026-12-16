import getErrorMessage from '@/lib/getErrorMessage';
import getCurrentUser from './getCurrentUser';
import client from '@/lib/prismadb';
import { publicUserSelect } from '@/lib/userSelect';

const getSavedJobList = async () => {
    try {
        const user = await getCurrentUser();
        if (!user) throw new Error('Unauthorized');

        const jobList = await client.jobPost.findMany({
            where: { savedByUserIds: { has: user.id } },
            include: {
                user: { select: publicUserSelect },
            },
            orderBy: { createdAt: 'desc' },
        });
        return { jobList };
    } catch (error) {
        return { error: getErrorMessage(error) };
    }
};

export default getSavedJobList;
