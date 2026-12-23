import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'PassGen Payment Status',
    description: 'Payment confirmation for PassGen.',
    robots: {
        index: false,
        follow: false,
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
