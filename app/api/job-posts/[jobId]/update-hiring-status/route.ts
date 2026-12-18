import { NextRequest, NextResponse } from 'next/server';
import getCurrentUser from '@/actions/getCurrentUser';
import client from '@/lib/prismadb';
import getErrorMessage from '@/lib/getErrorMessage';

type Params = {
    params: Promise<{ jobId: string }>;
};

/** Stops hiring on a post. Only the recruiter who posted it may do this. */
export async function PUT(req: NextRequest, props: Params) {
    const params = await props.params;
    try {
        const user = await getCurrentUser();
        if (!user)
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const existing = await client.jobPost.findUnique({
            where: { id: params.jobId },
            select: { userId: true },
        });
        if (!existing)
            return NextResponse.json({ message: 'Job post not found' }, { status: 404 });
        if (existing.userId !== user.id)
            return NextResponse.json({ message: 'Forbidden' }, { status: 403 });

        const jobPost = await client.jobPost.update({
            where: { id: params.jobId },
            data: { isHiring: false },
        });
        await client.jobApplication.updateMany({
            where: { status: 'applied', jobPostId: params.jobId },
            data: { status: 'rejected' },
        });

        return NextResponse.json(jobPost);
    } catch (error) {
        return NextResponse.json(
            { message: getErrorMessage(error), error },
            { status: 500 }
        );
    }
}
