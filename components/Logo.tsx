import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoMarkProps = { className?: string; inverted?: boolean };

/** The blue tile with a forward arrow: "come in". */
export const LogoMark = ({ className, inverted }: LogoMarkProps) => (
    <span
        aria-hidden='true'
        className={cn(
            'grid h-[30px] w-[30px] shrink-0 place-items-center rounded-lg',
            inverted ? 'bg-white text-brand' : 'bg-brand text-white',
            className
        )}
    >
        <svg
            width='16'
            height='16'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2.6'
            strokeLinecap='round'
            strokeLinejoin='round'
        >
            <path d='M5 12h12M13 6l6 6-6 6' />
        </svg>
    </span>
);

type LogoProps = {
    href?: string;
    inverted?: boolean;
    className?: string;
};

const Logo = ({ href = '/jobs', inverted, className }: LogoProps) => (
    <Link
        href={href}
        className={cn(
            'flex items-center gap-2.5 rounded-lg no-underline',
            inverted ? 'text-white' : 'text-ink',
            className
        )}
    >
        <LogoMark inverted={inverted} />
        <span className='text-[19px] font-bold tracking-[-0.02em] sm:text-[21px]'>
            Pasok
        </span>
    </Link>
);

export default Logo;
