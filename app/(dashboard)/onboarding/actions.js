'use server';
import { ensureAuthenticated } from '../../../lib/auth';
import { updateProfile } from '../../../lib/profile';
import { redirect } from 'next/navigation';

export async function savePreferencesAction(formData) {
    const userId = await ensureAuthenticated();

    const goals = formData.getAll('goals');
    const daysPerWeek = parseInt(formData.get('daysPerWeek'), 10);
    const intensity = formData.get('intensity');
    const equipment = formData.getAll('equipment');

    const errors = [];

    if (!goals || goals.length === 0) {
        errors.push('Please select at least one goal');
    }

    if (!daysPerWeek || daysPerWeek < 1 || daysPerWeek > 7) {
        errors.push('Please select between 1 and 7 days per week');
    }

    if (errors.length > 0) {
        return {
            success: false,
            errors
        };
    }

    const profileData = {
        goals,
        daysPerWeek,
        intensity: intensity || null,
        equipment: equipment.length > 0 ? equipment : []
    };

    const result = await updateProfile(userId, profileData);

    if (!result.success) {
        return {
            success: false,
            errors: ['Failed to save preferences. Please try again.']
        };
    }

    redirect('/dashboard');
}
