import { redirect } from 'next/navigation';
import getCurrentUser from '@/actions/getCurrentUser';
import Logo from '@/components/Logo';
import { isRole } from '@/layout/navItems';
import SelectRole from './components/SelectRole';

export const metadata = { title: 'Choose your role' };

const RoleSelection = async () => {
    const user = await getCurrentUser();

    if (user && isRole(user.role)) redirect('/jobs');

    const firstName = user?.name?.trim().split(/\s+/)[0];

    return (
        <div className='flex min-h-[100dvh] flex-col bg-canvas'>
            <header className='flex h-14 items-center border-b border-line bg-white px-4 lg:h-auto lg:border-0 lg:bg-transparent lg:px-10 lg:pt-10'>
                <Logo href='/role-selection' />
            </header>
            <main className='flex flex-1 items-start justify-center px-5 py-6 lg:items-center lg:py-10'>
                <SelectRole firstName={firstName} />
            </main>
        </div>
    );
};

export default RoleSelection;
