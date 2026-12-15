import { User } from '@prisma/client';
import UserAvatar from '@/components/UserAvatar';
import Logo from '@/components/Logo';
import DesktopNav from './DesktopNav';
import type { Role } from './navItems';

type Props = { user: User | null; role?: Role };

const Header = ({ user, role }: Props) => (
    <header className='sticky top-0 z-40 border-b border-line bg-white'>
        <div className='mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-6 px-4 md:h-16 md:px-10'>
            <div className='flex items-center gap-2'>
                <Logo href={role === 'recruiter' ? '/analytics' : '/jobs'} />
                {role === 'recruiter' && (
                    <span className='ml-1 rounded-md bg-line-soft px-2 py-[3px] text-[11px] font-semibold text-ink-muted md:text-xs'>
                        Recruiter
                    </span>
                )}
            </div>
            <div className='flex items-center gap-3'>
                {role && <DesktopNav role={role} />}
                <UserAvatar user={user} />
            </div>
        </div>
    </header>
);

export default Header;
