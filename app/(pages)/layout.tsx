import { redirect } from 'next/navigation';
import { type ReactNode } from 'react';
import RootLayout from '@/layout/RootLayout';
import getCurrentUser from '@/actions/getCurrentUser';
import { isRole } from '@/layout/navItems';

type Props = { children: ReactNode };

const Layout = async ({ children }: Props) => {
    const user = await getCurrentUser();

    if (user && !isRole(user.role)) redirect('/role-selection');

    return (
        <RootLayout>
            <main className='mx-auto w-full max-w-[1280px] px-4 py-5 md:px-10 md:py-8'>
                {children}
            </main>
        </RootLayout>
    );
};

export default Layout;
