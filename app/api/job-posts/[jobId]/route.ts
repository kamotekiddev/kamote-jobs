import { NextRequest, NextResponse } from 'next/server';

import getCurrentUser from '@/actions/getCurrentUser';
import getJobListById from '@/actions/getJobListById';
import serverError from '@/lib/serverError';

type Params = {
    params: Promise<{ jobId: string }>;
};
export async function GET(req: NextRequest, props: Params) {
    const params = await props.params;
    try {
        const user = await getCurrentUser();
        if (!user)
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const { jobPost, error } = await getJobListById(params.jobId, user.id);
        if (error) return NextResponse.json({ message: error }, { status: 500 });
        return NextResponse.json(jobPost);
    } catch (error) {
        return serverError(error);
    }
}
