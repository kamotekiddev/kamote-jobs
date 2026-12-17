import './globals.css';
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import AuthProvider from '@/provider/AuthProvider';
import { Toaster } from '@/components/ui/toaster';
import ReactQueryProvider from '@/provider/ReactQueryProvider';
import NextTopLoader from 'nextjs-toploader';
import {
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_URL,
    shareMetadata,
} from '@/lib/site';

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
    description: SITE_DESCRIPTION,
    ...shareMetadata({
        title: SITE_NAME,
        description: SITE_DESCRIPTION,
        path: '/',
    }),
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
