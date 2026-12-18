'use client';

import { useState } from 'react';
import { isAxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import { Briefcase, Check, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSelectRole } from '@/hooks/useRole';
import { cn } from '@/lib/utils';

type Role = 'jobseeker' | 'recruiter';

const roles: {
    value: Role;
    title: string;
    description: string;
    Icon: typeof Search;
}[] = [
    {
        value: 'jobseeker',
        title: "I'm looking for work",
        description:
            'Search open jobs, save the ones you like, apply with your resume link, and follow each application from Applied to Hired.',
        Icon: Search,
    },
    {
        value: 'recruiter',
        title: "I'm hiring",
        description:
            'Post jobs, review who applied, move people to Interview or Hired, and close a post when the role is filled.',
        Icon: Briefcase,
    },
];

const SelectRole = ({ firstName }: { firstName?: string }) => {
    const router = useRouter();
    const selectRole = useSelectRole();
    const [role, setRole] = useState<Role>('jobseeker');
    const [error, setError] = useState<string | null>(null);

    const handleContinue = async () => {
        setError(null);
        try {
            await selectRole.mutateAsync(role);
            router.refresh();
        } catch (err) {
            // Already chosen (say, in another tab): carry on to the app.
            if (isAxiosError(err) && err.response?.status === 409) {
                router.refresh();
                return;
            }
            setError(
                (isAxiosError<{ message: string }>(err) &&
                    err.response?.data.message) ||
                    "We couldn't save your choice. Try again."
            );
        }
    };

    return (
        <section className='flex w-full max-w-[760px] flex-col gap-5 lg:gap-7'>
            <div className='lg:text-center'>
                <h1 className='text-2xl font-bold tracking-[-0.02em] lg:text-[32px] lg:leading-tight'>
                    {firstName ? `Hi ${firstName}, how` : 'How'} will you use
                    Pasok?
                </h1>
                <p className='mt-1.5 text-sm text-ink-muted lg:mt-2 lg:text-base'>
                    <span className='lg:hidden'>Step 2 of 2 · you choose once.</span>
                    <span className='hidden lg:inline'>
                        This sets up your home screen. You choose once.
                    </span>
                </p>
            </div>
            <div
                role='radiogroup'
                aria-label='Your role'
                className='grid gap-3.5 lg:grid-cols-2 lg:gap-4'
            >
                {roles.map(({ value, title, description, Icon }) => {
                    const selected = role === value;
                    return (
                        <button
                            key={value}
                            type='button'
                            role='radio'
                            aria-checked={selected}
                            onClick={() => setRole(value)}
                            className={cn(
                                'flex items-start gap-3.5 rounded-[14px] bg-white p-[18px] text-left transition-[border-color,box-shadow] lg:flex-col lg:gap-3.5 lg:rounded-2xl lg:p-6',
                                selected
                                    ? 'border-2 border-brand shadow-[0_0_0_4px_theme(colors.brand.tint)]'
                                    : 'border border-line p-[19px] hover:border-line-strong lg:p-[25px]'
                            )}
                        >
                            <span className='flex shrink-0 items-center justify-between lg:w-full'>
                                <span
                                    className={cn(
                                        'grid h-10 w-10 place-items-center rounded-[10px] lg:h-11 lg:w-11',
                                        selected
                                            ? 'bg-brand-tint text-brand'
                                            : 'bg-line-soft text-ink-2'
                                    )}
                                >
                                    <Icon className='h-5 w-5' strokeWidth={2} aria-hidden='true' />
                                </span>
                                <RadioDot selected={selected} className='hidden lg:grid' />
                            </span>
                            <span className='flex flex-1 flex-col gap-1 lg:gap-3.5'>
                                <span className='text-[17px] font-semibold lg:text-xl'>
                                    {title}
                                </span>
                                <span className='text-sm leading-relaxed text-ink-muted lg:text-[15px]'>
                                    {description}
                                </span>
                            </span>
                            <RadioDot selected={selected} className='grid lg:hidden' />
                        </button>
                    );
                })}
            </div>
            {error && (
                <p role='alert' className='text-sm text-danger lg:text-center'>
                    {error}
                </p>
            )}
            <div className='sticky bottom-0 -mx-5 border-t border-line bg-white px-5 pb-6 pt-4 lg:static lg:mx-0 lg:flex lg:justify-center lg:border-0 lg:bg-transparent lg:p-0'>
                <Button
                    onClick={handleContinue}
                    disabled={selectRole.isPending}
                    className='h-12 w-full text-base lg:h-11 lg:w-auto lg:px-7 lg:text-[15px]'
                >
                    {selectRole.isPending
                        ? 'Setting up…'
                        : `Continue as ${role === 'jobseeker' ? 'jobseeker' : 'recruiter'}`}
                </Button>
            </div>
        </section>
    );
};

const RadioDot = ({
    selected,
    className,
}: {
    selected: boolean;
    className?: string;
}) => (
    <span
        aria-hidden='true'
        className={cn(
            'h-[22px] w-[22px] shrink-0 place-items-center rounded-full',
            selected ? 'bg-brand text-white' : 'border-[1.5px] border-line-strong',
            className
        )}
    >
        {selected && <Check className='h-3 w-3' strokeWidth={3.5} />}
    </span>
);

export default SelectRole;
