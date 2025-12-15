'use client';

export function ProgressTracker({ progress }) {
    const workoutProgress = (progress.completedWorkouts / progress.totalWorkouts) * 100;
    const mealProgress = (progress.mealsLogged / progress.totalMeals) * 100;
    const overallProgress = (workoutProgress + mealProgress) / 2;

    return (
        <div className="bg-white/5 backdrop-blur-sm rounded-lg border border-white/20">
            <div className="p-6 border-b border-white/20">
                <h2 className="text-2xl font-bold text-white">Progress Overview</h2>
                <p className="text-white/70 mt-1">Track your fitness journey</p>
            </div>

            <div className="p-6">
                {/* Overall Progress */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-white">Overall Progress</h3>
                        <span className="text-xl font-bold text-white">{Math.round(overallProgress)}%</span>
                    </div>
                    <div className="w-full h-4 bg-white/20 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${overallProgress}%` }}
                        />
                    </div>
                </div>

                {/* Detailed Progress */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Workouts */}
                    <div className="bg-white/5 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium text-white">Workouts</h4>
                            <div className="text-right">
                                <p className="text-lg font-bold text-white">{progress.completedWorkouts}</p>
                                <p className="text-xs text-white/70">of {progress.totalWorkouts}</p>
                            </div>
                        </div>
                        <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden mb-2">
                            <div 
                                className="h-full bg-blue-500 rounded-full transition-all duration-300"
                                style={{ width: `${workoutProgress}%` }}
                            />
                        </div>
                        <p className="text-xs text-white/70">{Math.round(workoutProgress)}% Complete</p>
                    </div>

                    {/* Meals */}
                    <div className="bg-white/5 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium text-white">Meals</h4>
                            <div className="text-right">
                                <p className="text-lg font-bold text-white">{progress.mealsLogged}</p>
                                <p className="text-xs text-white/70">of {progress.totalMeals}</p>
                            </div>
                        </div>
                        <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden mb-2">
                            <div 
                                className="h-full bg-green-500 rounded-full transition-all duration-300"
                                style={{ width: `${mealProgress}%` }}
                            />
                        </div>
                        <p className="text-xs text-white/70">{Math.round(mealProgress)}% Logged</p>
                    </div>

                    {/* Streak */}
                    <div className="bg-white/5 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium text-white">Current Streak</h4>
                            <div className="text-right">
                                <p className="text-lg font-bold text-white">{progress.streakDays}</p>
                                <p className="text-xs text-white/70">days</p>
                            </div>
                        </div>
                        <div className="text-center py-2">
                            {progress.streakDays > 0 ? (
                                <div className="flex items-center justify-center gap-1">
                                    <span className="text-2xl">🔥</span>
                                    <span className="text-white font-medium">On Fire!</span>
                                </div>
                            ) : (
                                <div className="flex items-center justify-center gap-1">
                                    <span className="text-2xl">💪</span>
                                    <span className="text-white/70 text-sm">Start Your Streak!</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Achievement Badges */}
                <div className="mt-6 pt-6 border-t border-white/20">
                    <h4 className="text-sm font-medium text-white/80 mb-3">Achievements</h4>
                    <div className="flex flex-wrap gap-2">
                        {workoutProgress >= 100 && (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-xs">
                                <span>💪</span>
                                Workout Warrior
                            </span>
                        )}
                        {mealProgress >= 100 && (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs">
                                <span>🥗</span>
                                Nutrition Master
                            </span>
                        )}
                        {progress.streakDays >= 7 && (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-xs">
                                <span>🔥</span>
                                Week Warrior
                            </span>
                        )}
                        {overallProgress >= 50 && overallProgress < 100 && (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs">
                                <span>⭐</span>
                                Getting Started
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}