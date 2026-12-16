import { Prisma } from '@prisma/client';

/**
 * What any signed-in user may see about another user. Never include the
 * full User row in a query result that reaches the browser: it carries
 * hashedPassword.
 */
export const publicUserSelect = Prisma.validator<Prisma.UserSelect>()({
    id: true,
    name: true,
    image: true,
});

/** An applicant, as their own recruiter sees them. */
export const applicantUserSelect = Prisma.validator<Prisma.UserSelect>()({
    ...publicUserSelect,
    email: true,
});

export type PublicUser = Prisma.UserGetPayload<{ select: typeof publicUserSelect }>;
export type ApplicantUser = Prisma.UserGetPayload<{ select: typeof applicantUserSelect }>;
