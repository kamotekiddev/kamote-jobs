import { NextRequest, NextResponse } from 'next/server';
import getCurrentUser from '@/actions/getCurrentUser';
import client from '@/lib/prismadb';
import getErrorMessage from '@/lib/getErrorMessage';

type Params = {
    params: Promise<{ jobId: string; applicationId: string }>;
};

const STATUSES = ['applied', 'interview', 'hired', 'rejected'];

/** Moves an applicant to another status. Only the post's recruiter may do this. */
export async function PUT(req: NextRequest, props: Params) {
    const params = await props.params;
    try {
        const user = await getCurrentUser();
        if (!user)
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const { status } = await req.json();
        if (!params.applicationId || !params.jobId || !STATUSES.includes(status))
            return NextResponse.json({ message: 'Invalid Data' }, { status: 400 });

        const application = await client.jobApplication.findFirst({
            where: { id: params.applicationId, jobPostId: params.jobId },
            select: { jobPost: { select: { userId: true } } },
        });
        if (!application)
            return NextResponse.json({ message: 'Application not found' }, { status: 404 });
        if (application.jobPost.userId !== user.id)
            return NextResponse.json({ message: 'Forbidden' }, { status: 403 });

        const updatedApplication = await client.jobApplication.update({
            where: { id: params.applicationId },
            data: { status },
        });
        return NextResponse.json(updatedApplication);
    } catch (error) {
        return NextResponse.json(
            { message: getErrorMessage(error), error },
            { status: 500 }
        );
    }
}
