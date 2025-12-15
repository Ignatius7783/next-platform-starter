import { ensureAuthenticated } from '../../../lib/auth';
import { getProfile } from '../../../lib/profile';
import { OnboardingForm } from './onboarding-form';
import { Card } from '../../../components/card';

export const metadata = {
    title: 'Preferences'
};

export default async function OnboardingPage() {
    const userId = await ensureAuthenticated();
    const profile = await getProfile(userId);

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Set Your Fitness Goals</h1>
                <p className="text-lg opacity-90">
                    Tell us about your fitness goals and schedule so we can create the perfect plan for you.
                </p>
            </div>

            <Card>
                <OnboardingForm profile={profile} />
            </Card>
        </div>
    );
}
