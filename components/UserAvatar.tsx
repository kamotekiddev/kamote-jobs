'use client';

import { signOut } from 'next-auth/react';
import { LogOut } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import getUserInitials from '@/lib/getUserInitials';

/** Only what the menu shows; never pass the full User row to the browser. */
export type AvatarUser = { name: string | null; email: string | null; image: string | null };

type UserAvatarProps = {
    user: AvatarUser | null;
};

const UserAvatar = ({ user }: UserAvatarProps) => {
    const userInitials = getUserInitials(user?.name ?? '');

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                aria-label={`Account menu for ${user?.name ?? 'you'}`}
                className='rounded-full'
            >
                <Avatar className='h-9 w-9'>
                    <AvatarImage src={user?.image ?? undefined} alt='' />
                    <AvatarFallback>{userInitials}</AvatarFallback>
                </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='w-60'>
                <DropdownMenuLabel className='font-normal'>
                    <span className='block truncate text-sm font-semibold text-ink'>
                        {user?.name}
                    </span>
                    <span className='block truncate text-[13px] text-ink-muted'>
                        {user?.email}
                    </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                    className='gap-2'
                    onClick={() => signOut({ callbackUrl: '/sign-in' })}
                >
                    <LogOut className='h-4 w-4' aria-hidden='true' />
                    Sign out
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default UserAvatar;
