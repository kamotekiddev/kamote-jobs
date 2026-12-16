import { JobApplication, JobPost } from '@prisma/client';
import { ApplicantUser } from '@/lib/userSelect';

export type FullJobApplication = JobApplication & {
    user: ApplicantUser;
    jobPost: JobPost;
};
