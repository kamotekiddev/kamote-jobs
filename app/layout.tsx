import './globals.css';
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import AuthProvider from '@/provider/AuthProvider';
import { Toaster } from '@/components/ui/toaster';
import ReactQueryProvider from '@/provider/ReactQueryProvider';
import NextTopLoader from 'nextjs-toploader';

export const metadata: Metadata = {
    title: { default: 'Pasok', template: '%s · Pasok' },
    description:
        'Find work in the Philippines and see where every application stands.',
};

type Props = {
    children: React.ReactNode;
};

export default function RootLayout({ children }: Props) {
    return (
        <html lang='en' className={GeistSans.variable}>
            <body>
                <NextTopLoader color='#1D5FD1' showSpinner={false} height={2} />
                <AuthProvider>
                    <ReactQueryProvider>{children}</ReactQueryProvider>
                </AuthProvider>
                <Toaster />
            </body>
        </html>
    );
}
