'use client';
import { useState } from 'react';
import { savePreferencesAction } from './actions';

export function OnboardingForm({ profile }) {
    const [errors, setErrors] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setErrors([]);
        setIsSubmitting(true);

        try {
            const formData = new FormData(event.target);
            const result = await savePreferencesAction(formData);

            if (result && !result.success) {
                setErrors(result.errors || ['An error occurred']);
                setIsSubmitting(false);
            }
        } catch (error) {
            console.error('Form submission error:', error);
            setErrors(['An unexpected error occurred. Please try again.']);
            setIsSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {errors.length > 0 && (
                <div className="p-4 bg-red-500/20 border border-red-500 rounded-lg">
                    <h3 className="font-semibold mb-2">Please fix the following errors:</h3>
                    <ul className="list-disc list-inside space-y-1">
                        {errors.map((error, index) => (
                            <li key={index}>{error}</li>
                        ))}
                    </ul>
                </div>
            )}

            <div>
                <label className="block text-lg font-semibold mb-3">
                    What are your fitness goals? <span className="text-red-400">*</span>
                </label>
                <div className="space-y-3">
                    <label className="flex items-center gap-3 p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10 transition">
                        <input
                            type="checkbox"
                            name="goals"
                            value="weight_loss"
                            defaultChecked={profile?.goals?.includes('weight_loss')}
                            className="w-5 h-5"
                        />
                        <span className="text-base">Weight Loss</span>
                    </label>
                    <label className="flex items-center gap-3 p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10 transition">
                        <input
                            type="checkbox"
                            name="goals"
                            value="muscle_gain"
                            defaultChecked={profile?.goals?.includes('muscle_gain')}
                            className="w-5 h-5"
                        />
                        <span className="text-base">Muscle Gain</span>
                    </label>
                    <label className="flex items-center gap-3 p-3 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10 transition">
                        <input
                            type="checkbox"
                            name="goals"
                            value="both"
                            defaultChecked={profile?.goals?.includes('both')}
                            className="w-5 h-5"
                        />
                        <span className="text-base">Both (Body Recomposition)</span>
                    </label>
                </div>
            </div>

            <div>
                <label className="block text-lg font-semibold mb-3">
                    How many days per week can you train? <span className="text-red-400">*</span>
                </label>
                <select
                    name="daysPerWeek"
                    defaultValue={profile?.daysPerWeek || ''}
                    className="w-full p-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-white/40 focus:outline-none"
                    required
                >
                    <option value="">Select days per week</option>
                    {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                        <option key={day} value={day}>
                            {day} {day === 1 ? 'day' : 'days'} per week
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="block text-lg font-semibold mb-3">Preferred Intensity (Optional)</label>
                <select
                    name="intensity"
                    defaultValue={profile?.intensity || ''}
                    className="w-full p-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-white/40 focus:outline-none"
                >
                    <option value="">Select intensity</option>
                    <option value="low">Low - Gentle and sustainable</option>
                    <option value="moderate">Moderate - Balanced challenge</option>
                    <option value="high">High - Maximum effort</option>
                </select>
            </div>

            <div>
                <label className="block text-lg font-semibold mb-3">Available Equipment (Optional)</label>
                <div className="space-y-2">
                    {[
                        { value: 'dumbbells', label: 'Dumbbells' },
                        { value: 'barbell', label: 'Barbell' },
                        { value: 'resistance_bands', label: 'Resistance Bands' },
                        { value: 'kettlebells', label: 'Kettlebells' },
                        { value: 'pull_up_bar', label: 'Pull-up Bar' },
                        { value: 'none', label: 'Bodyweight Only' }
                    ].map((item) => (
                        <label
                            key={item.value}
                            className="flex items-center gap-3 p-2 bg-white/5 rounded cursor-pointer hover:bg-white/10 transition"
                        >
                            <input
                                type="checkbox"
                                name="equipment"
                                value={item.value}
                                defaultChecked={profile?.equipment?.includes(item.value)}
                                className="w-4 h-4"
                            />
                            <span>{item.label}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="flex gap-4 pt-4">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-lg flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? 'Saving...' : 'Save Preferences'}
                </button>
            </div>
        </form>
    );
}
