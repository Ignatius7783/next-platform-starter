'use client';

export function OverviewCard({ overview, progress }) {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Goal Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="text-lg font-semibold mb-3 text-white/90">Your Goal</h3>
                <p className="text-2xl font-bold text-white mb-2">{overview.goal}</p>
                <p className="text-sm text-white/70">
                    Target Duration: {overview.estimatedDuration}
                </p>
            </div>

            {/* Calories Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="text-lg font-semibold mb-3 text-white/90">Daily Calories</h3>
                <p className="text-3xl font-bold text-white mb-1">{overview.targetCalories}</p>
                <p className="text-sm text-white/70">calories per day</p>
            </div>

            {/* Macros Card */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <h3 className="text-lg font-semibold mb-3 text-white/90">Daily Macros</h3>
                <div className="grid grid-cols-3 gap-3">
                    <div className="text-center">
                        <p className="text-xl font-bold text-white">{overview.macros.protein}g</p>
                        <p className="text-xs text-white/70">Protein</p>
                    </div>
                    <div className="text-center">
                        <p className="text-xl font-bold text-white">{overview.macros.carbs}g</p>
                        <p className="text-xs text-white/70">Carbs</p>
                    </div>
                    <div className="text-center">
                        <p className="text-xl font-bold text-white">{overview.macros.fat}g</p>
                        <p className="text-xs text-white/70">Fat</p>
                    </div>
                </div>
            </div>
        </div>
    );
}