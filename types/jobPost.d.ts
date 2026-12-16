import { JobPost, JobApplication } from '@prisma/client';
import { ApplicantUser, PublicUser } from '@/lib/userSelect';

export type JobPostApplication = JobApplication & { user: ApplicantUser };

/**
 * One job with its applications. For the post's recruiter that is every
 * application; for anyone else only their own. applicantCount is the total.
 */
export type FullJobPost = JobPost & {
    user: PublicUser;
    jobApplications: JobPostApplication[];
    applicantCount: number;
};
export type JobPostListItem = JobPost & { user: PublicUser };
