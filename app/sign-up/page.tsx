import { redirect } from 'next/navigation';
import getCurrentUser from '@/actions/getCurrentUser';
import AuthShell from '@/components/auth/AuthShell';
import { cn } from '@/lib/utils';
import SignUpForm from './SignUpForm';
import { publicPageMetadata } from '@/lib/site';

export const metadata = publicPageMetadata({
    title: 'Create your account',
    description:
        'Create a Pasok account to look for work or to hire, as a jobseeker or a recruiter.',
    path: '/sign-up',
});

const steps = [
    { title: 'Create your account', detail: 'Email or Google.' },
    { title: 'Choose your role', detail: 'Looking for work, or hiring.' },
    {
        title: 'Apply or post a job',
        detail: 'Then follow every application to the end.',
    },
];

const SignUp = async () => {
    const user = await getCurrentUser();

    if (user) redirect('/jobs');

    return (
        <AuthShell
            aside={
                <>
                    <h2 className='max-w-[440px] text-[40px] font-bold leading-[1.1] tracking-[-0.03em]'>
                        Three steps and you&apos;re in.
                    </h2>
                    <ol className='flex max-w-[420px] flex-col gap-3.5'>
                        {steps.map((step, i) => (
                            <li
                                key={step.title}
                                className='flex items-start gap-3.5 rounded-card bg-white px-[18px] py-4 text-ink'
                            >
                                <span
                                    className={cn(
                                        'grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-semibold',
                                        i === 0
                                            ? 'bg-brand text-white'
                                            : 'bg-brand-tint text-brand-dark'
                                    )}
                                >
                                    {i + 1}
                                </span>
                                <div>
                                    <div className='text-[15px] font-semibold'>
                                        {step.title}
                                    </div>
                                    <div className='text-sm text-ink-muted'>
                                        {step.detail}
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ol>
                </>
            }
        >
            <SignUpForm />
        </AuthShell>
    );
};

export default SignUp;
