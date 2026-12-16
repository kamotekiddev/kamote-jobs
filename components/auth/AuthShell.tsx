import { ReactNode } from 'react';
import Logo, { LogoMark } from '@/components/Logo';

type Props = {
    children: ReactNode;
    /** The blue panel beside the form on large screens. */
    aside: ReactNode;
    /** Shown in a blue band above the form on phones instead of the panel. */
    phoneTagline?: string;
};

const AuthShell = ({ children, aside, phoneTagline }: Props) => (
    <div className='grid min-h-[100dvh] bg-white lg:grid-cols-2'>
        <section className='flex flex-col lg:px-16 lg:py-10'>
            {phoneTagline ? (
                <div className='flex flex-col gap-5 bg-brand px-6 pb-7 pt-5 text-white lg:hidden'>
                    <span className='flex items-center gap-2'>
                        <LogoMark inverted className='h-7 w-7' />
                        <span className='text-[19px] font-bold tracking-[-0.02em]'>
                            Pasok
                        </span>
                    </span>
                    <p className='text-[22px] font-bold leading-tight tracking-[-0.02em]'>
                        {phoneTagline}
                    </p>
                </div>
            ) : (
                <div className='flex h-14 items-center border-b border-line px-4 lg:hidden'>
                    <Logo href='/sign-in' />
                </div>
            )}
            <div className='hidden lg:block'>
                <Logo href='/sign-in' />
            </div>
            <div className='flex flex-1 items-start justify-center px-6 py-6 lg:items-center lg:px-0 lg:py-10'>
                <div className='w-full max-w-[400px]'>{children}</div>
            </div>
        </section>
        <aside className='hidden flex-col justify-center gap-7 bg-brand p-16 text-white lg:flex'>
            {aside}
        </aside>
    </div>
);

export const AuthDivider = () => (
    <div className='flex items-center gap-3 text-[13px] text-ink-subtle'>
        <span className='h-px flex-1 bg-line' />
        or with email
        <span className='h-px flex-1 bg-line' />
    </div>
);

export const GoogleIcon = () => (
    <svg width='18' height='18' viewBox='0 0 24 24' aria-hidden='true'>
        <path
            fill='#4285F4'
            d='M22.5 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8z'
        />
        <path
            fill='#34A853'
            d='M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z'
        />
        <path
            fill='#FBBC05'
            d='M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.2a11 11 0 0 0 0 9.8z'
        />
        <path
            fill='#EA4335'
            d='M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z'
        />
    </svg>
);

export default AuthShell;
