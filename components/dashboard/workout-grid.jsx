'use client';

import { useState } from 'react';

export function WorkoutGrid({ workouts, onProgressUpdate }) {
    const [expandedDay, setExpandedDay] = useState(null);

    const toggleWorkoutComplete = (index) => {
        const workout = workouts[index];
        const newCompleted = !workout.completed;
        onProgressUpdate(index, newCompleted);
    };

    const toggleExpanded = (index) => {
        setExpandedDay(expandedDay === index ? null : index);
    };

    const isRestDay = (workout) => {
        return workout.type === 'Rest Day' || workout.exercises.length === 0;
    };

    return (
        <div className="bg-white/5 backdrop-blur-sm rounded-lg border border-white/20">
            <div className="p-6 border-b border-white/20">
                <h2 className="text-2xl font-bold text-white">Weekly Workouts</h2>
                <p className="text-white/70 mt-1">Track your daily workout progress</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-7 gap-4 p-6">
                {workouts.map((workout, index) => (
                    <div
                        key={index}
                        className={`
                            rounded-lg border transition-all duration-200 cursor-pointer
                            ${isRestDay(workout) 
                                ? 'bg-purple-500/20 border-purple-300/30' 
                                : workout.completed
                                    ? 'bg-green-500/20 border-green-300/30'
                                    : 'bg-blue-500/10 border-blue-300/20 hover:bg-blue-500/20'
                            }
                        `}
                        onClick={() => toggleExpanded(index)}
                    >
                        <div className="p-4">
                            {/* Day Header */}
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="font-semibold text-white text-sm">{workout.day}</h3>
                                <span className="text-xs text-white/60">{workout.date.split('-')[2]}</span>
                            </div>

                            {/* Workout Type */}
                            <div className="mb-3">
                                <p className={`text-xs font-medium px-2 py-1 rounded-full inline-block
                                    ${isRestDay(workout) 
                                        ? 'bg-purple-500/30 text-purple-100'
                                        : workout.completed
                                            ? 'bg-green-500/30 text-green-100'
                                            : 'bg-blue-500/30 text-blue-100'
                                    }
                                `}>
                                    {workout.type}
                                </p>
                            </div>

                            {/* Exercise Count */}
                            {!isRestDay(workout) && (
                                <div className="mb-3">
                                    <p className="text-xs text-white/70">
                                        {workout.exercises.length} exercises
                                    </p>
                                </div>
                            )}

                            {/* Completion Checkbox */}
                            <div className="flex items-center justify-between">
                                <span className="text-xs text-white/60">
                                    {isRestDay(workout) ? 'Rest' : 'Workout'}
                                </span>
                                {!isRestDay(workout) && (
                                    <label className="flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={workout.completed}
                                            onChange={(e) => {
                                                e.stopPropagation();
                                                toggleWorkoutComplete(index);
                                            }}
                                            className="sr-only"
                                        />
                                        <div className={`
                                            w-4 h-4 border-2 rounded flex items-center justify-center
                                            ${workout.completed 
                                                ? 'bg-green-500 border-green-500' 
                                                : 'border-white/40 hover:border-white/60'
                                            }
                                        `}>
                                            {workout.completed && (
                                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            )}
                                        </div>
                                    </label>
                                )}
                            </div>
                        </div>

                        {/* Expanded View */}
                        {expandedDay === index && (
                            <div className="border-t border-white/20 p-4 bg-black/10">
                                {isRestDay(workout) ? (
                                    <div className="text-center py-4">
                                        <p className="text-white/80 mb-2">Rest Day</p>
                                        <p className="text-sm text-white/60">Take time to recover and prepare for tomorrow!</p>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {workout.exercises.map((exercise, exIndex) => (
                                            <div key={exIndex} className="bg-white/5 rounded p-3">
                                                <h4 className="font-medium text-white text-sm mb-1">
                                                    {exercise.name}
                                                </h4>
                                                <div className="grid grid-cols-2 gap-2 text-xs text-white/70">
                                                    <div>
                                                        <span className="font-medium">Sets:</span> {exercise.sets}
                                                    </div>
                                                    <div>
                                                        <span className="font-medium">Reps:</span> {exercise.reps}
                                                    </div>
                                                    <div>
                                                        <span className="font-medium">Rest:</span> {exercise.rest}
                                                    </div>
                                                </div>
                                                {exercise.cues && (
                                                    <p className="text-xs text-white/60 mt-2 italic">
                                                        "{exercise.cues}"
                                                    </p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}