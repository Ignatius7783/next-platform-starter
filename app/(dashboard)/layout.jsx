import { ensureAuthenticated } from '../../lib/auth';
import { getProfile } from '../../lib/profile';
import Link from 'next/link';

export default async function DashboardLayout({ children }) {
    const userId = await ensureAuthenticated();
    const profile = await getProfile(userId);

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/20">
                <h1 className="text-2xl font-bold">Dashboard</h1>
                <div className="flex gap-4">
                    <Link href="/onboarding" className="btn">
                        Preferences
                    </Link>
                </div>
            </div>
            <div>{children}</div>
        </div>
    );
}
