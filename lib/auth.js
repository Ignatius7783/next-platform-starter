'use server';
import { cookies } from 'next/headers';

const USER_COOKIE = 'demo_user_id';

export async function getCurrentUserId() {
    const cookieStore = await cookies();
    const userId = cookieStore.get(USER_COOKIE)?.value;
    return userId || null;
}

export async function setCurrentUserId(userId) {
    const cookieStore = await cookies();
    cookieStore.set(USER_COOKIE, userId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 30
    });
}

export async function clearCurrentUser() {
    const cookieStore = await cookies();
    cookieStore.delete(USER_COOKIE);
}

export async function ensureAuthenticated() {
    const userId = await getCurrentUserId();
    if (!userId) {
        const newUserId = `user_${Date.now()}_${Math.random().toString(36).substring(7)}`;
        await setCurrentUserId(newUserId);
        return newUserId;
    }
    return userId;
}
