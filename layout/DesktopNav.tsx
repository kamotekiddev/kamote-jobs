'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import NavIcon from './NavIcon';
import { isNavActive, navItems, type Role } from './navItems';

const DesktopNav = ({ role }: { role: Role }) => {
    const pathname = usePathname();
    const items = navItems[role];

    return (
        <nav aria-label='Main' className='hidden items-center gap-1 md:flex'>
            {items
                .filter((item) => !item.primary)
                .map((item) => {
                    const active = isNavActive(item.href, pathname, role);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                                'rounded-lg px-3.5 py-2 text-[15px] font-medium no-underline transition-colors',
                                active
                                    ? 'bg-brand-tint text-brand'
                                    : 'text-ink-muted hover:bg-line-soft hover:text-ink'
                            )}
                        >
                            {item.label}
                        </Link>
                    );
                })}
            {items
                .filter((item) => item.primary)
                .map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className='ml-2 flex h-[38px] items-center gap-1.5 rounded-lg bg-brand px-3.5 text-[15px] font-semibold text-white no-underline transition-colors hover:bg-brand-dark'
                    >
                        <NavIcon name={item.icon} className='h-3.5 w-3.5' />
                        {item.label}
                    </Link>
                ))}
        </nav>
    );
};

export default DesktopNav;
