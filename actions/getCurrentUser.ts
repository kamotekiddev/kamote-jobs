import { cookies } from 'next/headers';
import authOptions from '@/lib/authOptions';
import { getServerSession } from 'next-auth';
import client from '@/lib/prismadb';

const getCurrentUser = async () => {
    // Read the request cookies outside the try/catch: this is how Next knows
    // the page depends on who is signed in. Swallowing it made the build
    // pre-render signed-in pages once, with no user.
    await cookies();

    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.email) return null;

        const currentUser = await client.user.findUnique({
            where: { email: session.user.email },
        });
        if (!currentUser) return null;
        return currentUser;
    } catch (error) {
        return null;
    }
};

export default getCurrentUser;
