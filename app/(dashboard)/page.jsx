'use client';

import { useState, useEffect } from 'react';
import { OverviewCard } from 'components/dashboard/overview-card';
import { WorkoutGrid } from 'components/dashboard/workout-grid';
import { DietSection } from 'components/dashboard/diet-section';
import { ProgressTracker } from 'components/dashboard/progress-tracker';
import { mockWorkoutPlan } from 'data/workout-plan';
import { mockUserProfile } from 'data/user-profile';

export default function Dashboard() {
    const [planData, setPlanData] = useState(mockWorkoutPlan);
    const [profileData, setProfileData] = useState(mockUserProfile);
    const [loading, setLoading] = useState(true);
    const [lastRefresh, setLastRefresh] = useState(new Date());
    const [isRegenerating, setIsRegenerating] = useState(false);

    // Simulate fetching data
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));
            setPlanData(mockWorkoutPlan);
            setProfileData(mockUserProfile);
            setLoading(false);
        };
        
        fetchData();
    }, [lastRefresh]);

    const handleRegeneratePlan = async () => {
        setIsRegenerating(true);
        try {
            // Simulate plan regeneration
            await new Promise(resolve => setTimeout(resolve, 2000));
            setLastRefresh(new Date());
        } catch (error) {
            console.error('Failed to regenerate plan:', error);
        } finally {
            setIsRegenerating(false);
        }
    };

    const handleProgressUpdate = (dayIndex, completed) => {
        const updatedPlan = {
            ...planData,
            weeklyWorkouts: planData.weeklyWorkouts.map((workout, index) =>
                index === dayIndex ? { ...workout, completed } : workout
            )
        };
        setPlanData(updatedPlan);
    };

    const handleMealProgressUpdate = (mealIndex, logged) => {
        const updatedPlan = {
            ...planData,
            dietPlan: {
                ...planData.dietPlan,
                meals: planData.dietPlan.meals.map((meal, index) =>
                    index === mealIndex ? { ...meal, logged } : meal
                )
            }
        };
        setPlanData(updatedPlan);
    };

    const handleDownloadPlan = () => {
        const planText = `
WORKOUT PLAN - ${planData.overview.goal}
Generated: ${planData.lastGenerated}

OVERVIEW
--------
Goal: ${planData.overview.goal}
Target Calories: ${planData.overview.targetCalories}
Daily Macros: ${planData.overview.macros.protein}g Protein, ${planData.overview.macros.carbs}g Carbs, ${planData.overview.macros.fat}g Fat

WEEKLY WORKOUTS
---------------
${planData.weeklyWorkouts.map(workout => `
${workout.day} (${workout.date})
Type: ${workout.type}
Status: ${workout.completed ? '✓ Completed' : '○ Not Completed'}

${workout.exercises.map(exercise => `- ${exercise.name}: ${exercise.sets} sets × ${exercise.reps} reps (${exercise.rest} rest)
  Cues: ${exercise.cues}`).join('\n')}

`).join('\n')}

DAILY NUTRITION PLAN
--------------------
Daily Targets: ${planData.dietPlan.dailyTargets.calories} calories, 
${planData.dietPlan.dailyTargets.protein}g protein, ${planData.dietPlan.dailyTargets.carbs}g carbs, ${planData.dietPlan.dailyTargets.fat}g fat

MEALS
${planData.dietPlan.meals.map(meal => `
${meal.type} (${meal.time})
Calories: ${meal.calories} | Protein: ${meal.protein}g | Carbs: ${meal.carbs}g | Fat: ${meal.fat}g
Foods: ${meal.foods.map(food => `${food.name} (${food.amount})`).join(', ')}
Status: ${meal.logged ? '✓ Logged' : '○ Not Logged'}
`).join('\n')}
        `;

        navigator.clipboard.writeText(planText).then(() => {
            alert('Plan copied to clipboard!');
        }).catch(() => {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = planText;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            alert('Plan copied to clipboard!');
        });
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white"></div>
            </div>
        );
    }

    if (!planData) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen text-center">
                <h1 className="text-3xl font-bold mb-4">No Plan Found</h1>
                <p className="text-lg mb-8">You don't have a workout plan yet. Generate one to get started!</p>
                <button
                    onClick={handleRegeneratePlan}
                    disabled={isRegenerating}
                    className="btn btn-lg"
                >
                    {isRegenerating ? 'Generating...' : 'Generate Your First Plan'}
                </button>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-8 sm:gap-12">
            <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl sm:text-4xl font-bold">Dashboard</h1>
                    <p className="text-lg opacity-90">
                        Welcome back, {profileData.name}!
                    </p>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
                    <button
                        onClick={handleDownloadPlan}
                        className="btn btn-outline"
                    >
                        Download Plan
                    </button>
                    <button
                        onClick={handleRegeneratePlan}
                        disabled={isRegenerating}
                        className="btn"
                    >
                        {isRegenerating ? 'Regenerating...' : 'Regenerate Plan'}
                    </button>
                </div>
            </header>

            <div className="flex flex-col gap-2 text-sm opacity-75">
                <p>Last updated: {lastRefresh.toLocaleString()}</p>
            </div>

            <OverviewCard overview={planData.overview} progress={planData.progress} />

            <WorkoutGrid 
                workouts={planData.weeklyWorkouts}
                onProgressUpdate={handleProgressUpdate}
            />

            <DietSection 
                dietPlan={planData.dietPlan}
                onProgressUpdate={handleMealProgressUpdate}
            />

            <ProgressTracker progress={planData.progress} />
        </div>
    );
}