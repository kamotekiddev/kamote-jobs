import Link from 'next/link';
import Logo from '@/components/Logo';
import { publicPageMetadata } from '@/lib/site';

export const metadata = publicPageMetadata({
    title: 'Privacy policy',
    description:
        'What Pasok collects when you sign up, apply for a job or post one, how it is used, and how to have it removed.',
    path: '/privacy',
});

const UPDATED = 'December 18, 2026';
const CONTACT = 'kamotekid.dev@gmail.com';

const sections: { title: string; body: React.ReactNode }[] = [
    {
        title: 'What Pasok is',
        body: (
            <p>
                Pasok is a job board built as a portfolio project. Jobseekers
                browse and apply for jobs, and recruiters post jobs and review
                applicants. This page explains what the site stores about you.
            </p>
        ),
    },
    {
        title: 'What we collect',
        body: (
            <ul>
                <li>
                    <strong>Your account:</strong> your name, email address and
                    role (jobseeker or recruiter). If you sign up with a
                    password, only a hashed copy is stored, never the password
                    itself. If you sign in with Google, we receive your name,
                    email address and profile picture from Google, and nothing
                    else.
                </li>
                <li>
                    <strong>When you apply:</strong> the introduction, contact
                    number, email address and resume link you type into the
                    application.
                </li>
                <li>
                    <strong>When you post a job:</strong> the job title, company
                    name, location, work type and description.
                </li>
                <li>
                    <strong>What you save:</strong> the list of jobs you have
                    saved.
                </li>
            </ul>
        ),
    },
    {
        title: 'Who can see it',
        body: (
            <ul>
                <li>
                    A recruiter sees the name, email address, contact number,
                    introduction and resume link of people who applied to{' '}
                    <em>their own</em> job posts, and no one else&rsquo;s.
                </li>
                <li>
                    Signed-in users see a job post&rsquo;s details and the
                    poster&rsquo;s name and picture.
                </li>
                <li>
                    We do not sell your data, show ads, or share it with
                    advertisers.
                </li>
            </ul>
        ),
    },
    {
        title: 'Cookies',
        body: (
            <p>
                Pasok uses one session cookie to keep you signed in. It does not
                use advertising or tracking cookies.
            </p>
        ),
    },
    {
        title: 'Services that handle your data',
        body: (
            <p>
                The site is hosted on Vercel and its data is stored in a
                Postgres database on Neon. Google handles sign-in if you choose
                it. These providers process data only to run Pasok.
            </p>
        ),
    },
    {
        title: 'Your choices',
        body: (
            <p>
                You can withdraw an application you have sent while it is still
                open. To have your account and everything linked to it removed,
                or to ask what is stored about you, email{' '}
                <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
            </p>
        ),
    },
    {
        title: 'Changes',
        body: (
            <p>
                If this policy changes, the date at the top of this page changes
                with it.
            </p>
        ),
    },
];

export default function PrivacyPage() {
    return (
        <div className='min-h-[100dvh] bg-white'>
            <header className='flex h-14 items-center border-b border-line px-4 lg:h-16 lg:px-10'>
                <Logo href='/sign-in' />
            </header>
            <main className='mx-auto w-full max-w-[680px] px-6 pb-16 pt-8 lg:pt-12'>
                <h1 className='text-[28px] font-bold leading-tight tracking-[-0.02em] text-ink lg:text-[32px]'>
                    Privacy policy
                </h1>
                <p className='mt-2 text-sm text-ink-muted'>
                    Last updated {UPDATED}
                </p>
                <div className='mt-8 flex flex-col gap-8'>
                    {sections.map(({ title, body }) => (
                        <section
                            key={title}
                            className='text-[15px] leading-relaxed text-ink-2 [&_a]:font-semibold [&_a]:text-brand [&_a]:no-underline hover:[&_a]:text-brand-dark [&_li]:mt-2 [&_strong]:text-ink [&_ul]:list-disc [&_ul]:pl-5'
                        >
                            <h2 className='mb-2 text-lg font-bold tracking-[-0.01em] text-ink'>
                                {title}
                            </h2>
                            {body}
                        </section>
                    ))}
                </div>
                <p className='mt-12 text-sm text-ink-muted'>
                    <Link
                        href='/sign-up'
                        className='font-semibold text-brand no-underline hover:text-brand-dark'
                    >
                        Create an account
                    </Link>{' '}
                    or{' '}
                    <Link
                        href='/sign-in'
                        className='font-semibold text-brand no-underline hover:text-brand-dark'
                    >
                        sign in
                    </Link>
                    .
                </p>
            </main>
        </div>
    );
}
