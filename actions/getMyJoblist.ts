import getErrorMessage from '@/lib/getErrorMessage';
import getCurrentUser from './getCurrentUser';
import client from '@/lib/prismadb';
import { publicUserSelect } from '@/lib/userSelect';

const getMyJobList = async () => {
    try {
        const user = await getCurrentUser();
        if (!user) throw new Error('Unauthorized');

        const jobList = await client.jobPost.findMany({
            where: { userId: user.id },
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

export default getMyJobList;
