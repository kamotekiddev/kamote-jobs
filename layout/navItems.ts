export const ROLES = ['jobseeker', 'recruiter'] as const;
export type Role = (typeof ROLES)[number];

/** True only for the two roles Pasok knows; anything else counts as no role yet. */
export const isRole = (value: unknown): value is Role =>
    ROLES.includes(value as Role);

export type NavItem = {
    href: string;
    label: string;
    icon: 'search' | 'saved' | 'applications' | 'dashboard' | 'post' | 'posts';
    primary?: boolean;
};

export const navItems: Record<Role, NavItem[]> = {
    jobseeker: [
        { href: '/jobs', label: 'Find jobs', icon: 'search' },
        { href: '/jobs/saved', label: 'Saved', icon: 'saved' },
        {
            href: '/jobs/my-job-applications',
            label: 'Applications',
            icon: 'applications',
        },
    ],
    recruiter: [
        { href: '/analytics', label: 'Dashboard', icon: 'dashboard' },
        { href: '/jobs/create', label: 'Post a job', icon: 'post', primary: true },
        { href: '/jobs/owned', label: 'My posts', icon: 'posts' },
    ],
};

const sectionRoutes = ['/jobs/saved', '/jobs/my-job-applications', '/jobs/owned', '/jobs/create'];

export const isJobDetailPath = (pathname: string) =>
    pathname.startsWith('/jobs/') &&
    !sectionRoutes.some((route) => pathname.startsWith(route));

/** A job detail page (/jobs/:id) belongs to Find jobs for jobseekers and to My posts for recruiters. */
export const isNavActive = (href: string, pathname: string, role: Role) => {
    if (pathname === href) return true;
    if (!isJobDetailPath(pathname)) return false;
    return role === 'jobseeker' ? href === '/jobs' : href === '/jobs/owned';
};
