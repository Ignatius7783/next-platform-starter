'use client';

import { useState } from 'react';

export function DietSection({ dietPlan, onProgressUpdate }) {
    const [expandedMeal, setExpandedMeal] = useState(null);

    const toggleMealLogged = (index) => {
        const meal = dietPlan.meals[index];
        const newLogged = !meal.logged;
        onProgressUpdate(index, newLogged);
    };

    const toggleExpanded = (index) => {
        setExpandedMeal(expandedMeal === index ? null : index);
    };

    const totalLoggedMeals = dietPlan.meals.filter(meal => meal.logged).length;
    const progressPercentage = (totalLoggedMeals / dietPlan.meals.length) * 100;

    return (
        <div className="bg-white/5 backdrop-blur-sm rounded-lg border border-white/20">
            <div className="p-6 border-b border-white/20">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white">Daily Nutrition Plan</h2>
                        <p className="text-white/70 mt-1">Track your meals and hit your macro targets</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-white/70">Meal Progress</p>
                        <p className="text-xl font-bold text-white">{totalLoggedMeals}/{dietPlan.meals.length}</p>
                        <div className="w-24 h-2 bg-white/20 rounded-full mt-1">
                            <div 
                                className="h-full bg-green-500 rounded-full transition-all duration-300"
                                style={{ width: `${progressPercentage}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Daily Targets */}
            <div className="p-6 border-b border-white/20">
                <h3 className="text-lg font-semibold text-white mb-4">Daily Targets</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-white/5 rounded-lg p-3 text-center">
                        <p className="text-2xl font-bold text-white">{dietPlan.dailyTargets.calories}</p>
                        <p className="text-xs text-white/70">Calories</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 text-center">
                        <p className="text-2xl font-bold text-white">{dietPlan.dailyTargets.protein}g</p>
                        <p className="text-xs text-white/70">Protein</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 text-center">
                        <p className="text-2xl font-bold text-white">{dietPlan.dailyTargets.carbs}g</p>
                        <p className="text-xs text-white/70">Carbs</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 text-center">
                        <p className="text-2xl font-bold text-white">{dietPlan.dailyTargets.fat}g</p>
                        <p className="text-xs text-white/70">Fat</p>
                    </div>
                </div>
            </div>

            {/* Meals */}
            <div className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Today's Meals</h3>
                <div className="space-y-3">
                    {dietPlan.meals.map((meal, index) => (
                        <div
                            key={index}
                            className="bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-colors"
                        >
                            <div 
                                className="p-4 cursor-pointer"
                                onClick={() => toggleExpanded(index)}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h4 className="font-medium text-white">{meal.type}</h4>
                                            <span className="text-sm text-white/60">{meal.time}</span>
                                        </div>
                                        <div className="grid grid-cols-4 gap-2 text-xs">
                                            <span className="text-white/80">{meal.calories} cal</span>
                                            <span className="text-blue-300">{meal.protein}g protein</span>
                                            <span className="text-yellow-300">{meal.carbs}g carbs</span>
                                            <span className="text-purple-300">{meal.fat}g fat</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <label className="flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={meal.logged}
                                                onChange={(e) => {
                                                    e.stopPropagation();
                                                    toggleMealLogged(index);
                                                }}
                                                className="sr-only"
                                            />
                                            <div className={`
                                                w-5 h-5 border-2 rounded flex items-center justify-center
                                                ${meal.logged 
                                                    ? 'bg-green-500 border-green-500' 
                                                    : 'border-white/40 hover:border-white/60'
                                                }
                                            `}>
                                                {meal.logged && (
                                                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                )}
                                            </div>
                                        </label>
                                        <div className="text-white/40">
                                            {expandedMeal === index ? '−' : '+'}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Expanded Foods List */}
                            {expandedMeal === index && (
                                <div className="border-t border-white/10 p-4 bg-black/10">
                                    <h5 className="text-sm font-medium text-white/80 mb-3">Foods:</h5>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        {meal.foods.map((food, foodIndex) => (
                                            <div key={foodIndex} className="flex justify-between items-center text-sm">
                                                <span className="text-white/80">{food.name}</span>
                                                <span className="text-white/60">{food.amount}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}