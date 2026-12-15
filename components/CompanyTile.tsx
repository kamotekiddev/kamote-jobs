import { cn } from '@/lib/utils';
import { companyInitials, companyTileColor } from '@/lib/companyTile';

type Props = {
    name?: string;
    size?: 'sm' | 'md' | 'lg';
    muted?: boolean;
    className?: string;
};

const sizes = {
    sm: 'h-10 w-10 rounded-[9px] text-sm',
    md: 'h-12 w-12 rounded-tile text-[15px]',
    lg: 'h-14 w-14 rounded-xl text-lg',
};

/** Initials on a color picked from the company name. Not a logo. */
const CompanyTile = ({ name = '', size = 'md', muted, className }: Props) => (
    <span
        aria-hidden='true'
        className={cn(
            'grid shrink-0 place-items-center font-semibold text-white',
            sizes[size],
            muted && 'opacity-55',
            className
        )}
        style={{ backgroundColor: companyTileColor(name) }}
    >
        {companyInitials(name)}
    </span>
);

export default CompanyTile;
