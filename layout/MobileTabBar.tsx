'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import NavIcon from './NavIcon';
import { isJobDetailPath, isNavActive, navItems, type Role } from './navItems';

/** Phone navigation: three tabs pinned to the bottom of the screen. */
const MobileTabBar = ({ role }: { role: Role }) => {
    const pathname = usePathname();

    // These pages pin their own action bar to the bottom instead.
    const hasActionBar =
        (role === 'jobseeker' && isJobDetailPath(pathname)) ||
        pathname === '/jobs/create';
    if (hasActionBar) return null;

    return (
        <nav
            aria-label='Main'
            className='fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-white pb-[max(8px,env(safe-area-inset-bottom))] md:hidden'
        >
            {navItems[role].map((item) => {
                const active = isNavActive(item.href, pathname, role);
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                            'flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium no-underline',
                            active ? 'text-brand' : 'text-ink-muted'
                        )}
                    >
                        {item.primary ? (
                            <span className='grid h-7 w-9 place-items-center rounded-lg bg-brand text-white'>
                                <NavIcon name={item.icon} className='h-4 w-4' />
                            </span>
                        ) : (
                            <NavIcon
                                name={item.icon}
                                active={active}
                                className='h-[22px] w-[22px]'
                            />
                        )}
                        {item.label}
                    </Link>
                );
            })}
        </nav>
    );
};

export default MobileTabBar;
