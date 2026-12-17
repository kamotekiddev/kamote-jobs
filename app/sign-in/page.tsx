import { redirect } from 'next/navigation';
import getCurrentUser from '@/actions/getCurrentUser';
import AuthShell from '@/components/auth/AuthShell';
import StatusPill, { type PillKind } from '@/components/StatusPill';
import SignInForm from './components/SignInForm';
import { publicPageMetadata } from '@/lib/site';

export const metadata = publicPageMetadata({
    title: 'Sign in',
    description:
        'Sign in to Pasok to find work in the Philippines and track every application.',
    path: '/sign-in',
});

// An illustration of the applications list, not anyone's real data.
const exampleRows: { title: string; company: string; kind: PillKind }[] = [
    { title: 'React Developer', company: 'Kalye Commerce', kind: 'interview' },
    { title: 'Data Analyst', company: 'Habi Finance', kind: 'applied' },
    { title: 'Barista Trainer', company: 'Kapehan Roasters', kind: 'hired' },
];

const SignIn = async () => {
    const user = await getCurrentUser();

    if (user) redirect('/jobs');

    return (
        <AuthShell
            phoneTagline='Pasok ka. Find work and see where every application stands.'
            aside={
                <>
                    <h2 className='max-w-[440px] text-[40px] font-bold leading-[1.1] tracking-[-0.03em]'>
                        Pasok ka. Find work and see exactly where every
                        application stands.
                    </h2>
                    <div
                        aria-hidden='true'
                        className='max-w-[420px] rounded-card bg-white px-5 py-2 text-ink shadow-[0_20px_40px_rgba(16,24,40,0.25)]'
                    >
                        {exampleRows.map((row, i) => (
                            <div
                                key={row.title}
                                className={
                                    'flex items-center justify-between gap-3 py-3' +
                                    (i ? ' border-t border-line-soft' : '')
                                }
                            >
                                <div>
                                    <div className='text-[15px] font-semibold'>
                                        {row.title}
                                    </div>
                                    <div className='text-[13px] text-ink-muted'>
                                        {row.company}
                                    </div>
                                </div>
                                <StatusPill kind={row.kind} />
                            </div>
                        ))}
                    </div>
                    <p className='max-w-[420px] text-[15px] text-[#D5E3FB]'>
                        For jobseekers: apply in one step and follow each
                        application. For recruiters: post a job and move
                        applicants from Applied to Hired.
                    </p>
                </>
            }
        >
            <SignInForm />
        </AuthShell>
    );
};

export default SignIn;
