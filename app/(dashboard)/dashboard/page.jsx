import { ensureAuthenticated } from '../../../lib/auth';
import { getProfile, hasCompletedOnboarding } from '../../../lib/profile';
import { redirect } from 'next/navigation';
import { Card } from '../../../components/card';

export const metadata = {
    title: 'Dashboard'
};

export default async function DashboardPage() {
    const userId = await ensureAuthenticated();
    const completed = await hasCompletedOnboarding(userId);

    if (!completed) {
        redirect('/onboarding');
    }

    const profile = await getProfile(userId);

    return (
        <div className="flex flex-col gap-6">
            <Card title="Your Fitness Plan">
                <div className="space-y-4">
                    <div>
                        <h3 className="font-semibold mb-2">Goals</h3>
                        <ul className="list-disc list-inside">
                            {profile.goals?.map((goal) => (
                                <li key={goal} className="capitalize">
                                    {goal.replace('_', ' ')}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2">Training Schedule</h3>
                        <p>{profile.daysPerWeek} days per week</p>
                    </div>
                    {profile.intensity && (
                        <div>
                            <h3 className="font-semibold mb-2">Intensity</h3>
                            <p className="capitalize">{profile.intensity}</p>
                        </div>
                    )}
                    {profile.equipment && profile.equipment.length > 0 && (
                        <div>
                            <h3 className="font-semibold mb-2">Available Equipment</h3>
                            <ul className="list-disc list-inside">
                                {profile.equipment.map((item) => (
                                    <li key={item} className="capitalize">
                                        {item.replace('_', ' ')}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </Card>
            <Card title="Ready to Generate">
                <p className="mb-4">
                    Your preferences are saved! You can now generate personalized workout plans based on
                    your goals and schedule.
                </p>
                <button className="btn" disabled>
                    Generate Plan (Coming Soon)
                </button>
            </Card>
        </div>
    );
}
