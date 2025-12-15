'use server';
import { getStore } from '@netlify/blobs';

function getProfileStore() {
    return getStore({ name: 'profiles', consistency: 'strong' });
}

export async function getProfile(userId) {
    try {
        const store = getProfileStore();
        const profile = await store.get(userId, { type: 'json' });
        return profile;
    } catch (error) {
        console.error('Error fetching profile:', error);
        return null;
    }
}

export async function updateProfile(userId, profileData) {
    try {
        const store = getProfileStore();
        const existing = await getProfile(userId);
        const updated = {
            ...existing,
            ...profileData,
            updatedAt: new Date().toISOString()
        };
        await store.setJSON(userId, updated);
        return { success: true, profile: updated };
    } catch (error) {
        console.error('Error updating profile:', error);
        return { success: false, error: error.message };
    }
}

export async function hasCompletedOnboarding(userId) {
    const profile = await getProfile(userId);
    if (!profile) return false;
    
    return !!(
        profile.goals &&
        profile.goals.length > 0 &&
        profile.daysPerWeek &&
        profile.daysPerWeek >= 1 &&
        profile.daysPerWeek <= 7
    );
}
