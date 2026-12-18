import { NextRequest, NextResponse } from 'next/server';
import getCurrentUser from '@/actions/getCurrentUser';
import client from '@/lib/prismadb';
import getErrorMessage from '@/lib/getErrorMessage';

type Params = {
    params: Promise<{ jobId: string }>;
};

export async function POST(req: NextRequest, props: Params) {
    const params = await props.params;
    try {
        const user = await getCurrentUser();
        const { caption, contactNo, email, resumeLink } = await req.json();

        if (!user)
            return NextResponse.json(
                { message: 'Unauthorized' },
                { status: 401 }
            );

        if (!contactNo || !email || !params.jobId)
            return NextResponse.json(
                { message: 'Invalid Data' },
                { status: 400 }
            );

        if (user.role !== 'jobseeker')
            return NextResponse.json(
                { message: 'Only jobseekers can apply' },
                { status: 403 }
            );

        const jobPost = await client.jobPost.findUnique({
            where: { id: params.jobId },
            select: { userId: true, isHiring: true },
        });
        if (!jobPost)
            return NextResponse.json({ message: 'Job post not found' }, { status: 404 });
        if (jobPost.userId === user.id)
            return NextResponse.json(
                { message: "You can't apply to your own job post" },
                { status: 403 }
            );
        if (!jobPost.isHiring)
            return NextResponse.json(
                { message: 'This job is no longer taking applications' },
                { status: 409 }
            );

        const existingApplication = await client.jobApplication.findFirst({
            where: { jobPostId: params.jobId, userId: user.id },
        });

        if (existingApplication)
            return NextResponse.json(
                { message: 'You already applied to this job' },
                { status: 400 }
            );

        const application = await client.jobApplication.create({
            data: {
                jobPostId: params.jobId,
                contactNo,
                email,
                resumeLink,
                caption,
                userId: user.id,
            },
        });

        return NextResponse.json(application);
    } catch (error) {
        return NextResponse.json(
            { message: getErrorMessage(error), error },
            { status: 500 }
        );
    }
}
