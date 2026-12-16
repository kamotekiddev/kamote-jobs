import { ReactNode } from 'react';
import getCurrentUser from '@/actions/getCurrentUser';
import Header from './Header';
import MobileTabBar from './MobileTabBar';
import type { Role } from './navItems';

type Props = {
    children: ReactNode;
};

const RootLayout = async ({ children }: Props) => {
    const user = await getCurrentUser();
    const role = (user?.role ?? undefined) as Role | undefined;

    return (
        <div className='flex min-h-[100dvh] flex-col'>
            <Header
                user={user && { name: user.name, email: user.email, image: user.image }}
                role={role}
            />
            <div className='flex-1 pb-[calc(72px+env(safe-area-inset-bottom))] md:pb-0'>
                {children}
            </div>
            {role && <MobileTabBar role={role} />}
        </div>
    );
};

export default RootLayout;
