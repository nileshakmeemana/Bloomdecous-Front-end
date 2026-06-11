import { Inter } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import './globals.css';
import LenisScroll from '@/components/lenis-scroll';
import PageLoader from '@/components/page-loader';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-sans',
});

export const metadata = {
    title: "BloomdecoUS",
    description: "Create Beautiful Moments",
    verification: {
        google: 'ilr44OiIJ6cwtcdnmjHW4nVo7_-eYkK9w8B2G5ErAuI',
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang='en'>
            <LenisScroll />
            <body className="overflow-x-hidden">
                <PageLoader />
                {children}
            </body>
            <GoogleAnalytics gaId='G-F50BV1PH31' />
        </html>
    );
}

<meta name="google-site-verification" content="ilr44OiIJ6cwtcdnmjHW4nVo7_-eYkK9w8B2G5ErAuI" />
