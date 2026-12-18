import { NextRequest, NextResponse } from 'next/server';
import getCurrentUser from '@/actions/getCurrentUser';
import client from '@/lib/prismadb';
import getErrorMessage from '@/lib/getErrorMessage';

type Params = {
    params: Promise<{ jobId: string; applicationId: string }>;
};

/** Withdraws an application. Only the jobseeker who sent it may do this. */
export async function DELETE(req: NextRequest, props: Params) {
    const params = await props.params;
    try {
        const user = await getCurrentUser();
        if (!user)
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        if (!params.applicationId || !params.jobId)
            return NextResponse.json({ message: 'Invalid Data' }, { status: 400 });

        const application = await client.jobApplication.findFirst({
            where: { id: params.applicationId, jobPostId: params.jobId },
            select: { userId: true },
        });
        if (!application)
            return NextResponse.json({ message: 'Application not found' }, { status: 404 });
        if (application.userId !== user.id)
            return NextResponse.json({ message: 'Forbidden' }, { status: 403 });

        const deletedApplication = await client.jobApplication.delete({
            where: { id: params.applicationId },
        });
        return NextResponse.json(deletedApplication);
    } catch (error) {
        return NextResponse.json(
            { message: getErrorMessage(error), error },
            { status: 500 }
        );
    }
}
