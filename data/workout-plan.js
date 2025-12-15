export const mockWorkoutPlan = {
    id: 'plan-123',
    userId: 'user-123',
    startDate: '2024-12-15',
    duration: 4, // weeks
    lastGenerated: '2024-12-15T10:30:00Z',
    goal: 'Build Muscle',
    overview: {
        goal: 'Build Muscle',
        targetCalories: 2800,
        macros: {
            protein: 180,
            carbs: 280,
            fat: 90
        },
        estimatedDuration: '45-60 minutes per workout'
    },
    weeklyWorkouts: [
        {
            day: 'Monday',
            date: '2024-12-16',
            type: 'Upper Body Strength',
            exercises: [
                {
                    name: 'Bench Press',
                    sets: 4,
                    reps: '8-10',
                    rest: '2-3 min',
                    cues: 'Keep core tight, touch chest lightly'
                },
                {
                    name: 'Pull-ups',
                    sets: 3,
                    reps: '6-8',
                    rest: '2 min',
                    cues: 'Full range of motion, control descent'
                },
                {
                    name: 'Overhead Press',
                    sets: 3,
                    reps: '8-10',
                    rest: '2 min',
                    cues: 'Brace core, press straight up'
                }
            ],
            completed: false
        },
        {
            day: 'Tuesday',
            date: '2024-12-17',
            type: 'Rest Day',
            exercises: [],
            completed: true
        },
        {
            day: 'Wednesday',
            date: '2024-12-18',
            type: 'Lower Body Strength',
            exercises: [
                {
                    name: 'Squats',
                    sets: 4,
                    reps: '8-10',
                    rest: '2-3 min',
                    cues: 'Knees track over toes, go parallel'
                },
                {
                    name: 'Deadlifts',
                    sets: 3,
                    reps: '6-8',
                    rest: '3 min',
                    cues: 'Keep back neutral, pull with legs'
                },
                {
                    name: 'Walking Lunges',
                    sets: 3,
                    reps: '12 each leg',
                    rest: '90 sec',
                    cues: 'Step far enough, vertical torso'
                }
            ],
            completed: false
        },
        {
            day: 'Thursday',
            date: '2024-12-19',
            type: 'Rest Day',
            exercises: [],
            completed: true
        },
        {
            day: 'Friday',
            date: '2024-12-20',
            type: 'Full Body Circuit',
            exercises: [
                {
                    name: 'Push-ups',
                    sets: 3,
                    reps: '10-15',
                    rest: '60 sec',
                    cues: 'Straight line from head to heels'
                },
                {
                    name: 'Kettlebell Swings',
                    sets: 3,
                    reps: '15',
                    rest: '60 sec',
                    cues: 'Hinge at hips, explosive hip drive'
                },
                {
                    name: 'Burpees',
                    sets: 3,
                    reps: '8-12',
                    rest: '90 sec',
                    cues: 'Full push-up and jump explosively'
                }
            ],
            completed: false
        },
        {
            day: 'Saturday',
            date: '2024-12-21',
            type: 'Rest Day',
            exercises: [],
            completed: true
        },
        {
            day: 'Sunday',
            date: '2024-12-22',
            type: 'Active Recovery',
            exercises: [
                {
                    name: 'Yoga Flow',
                    sets: 1,
                    reps: '20-30 min',
                    rest: 'as needed',
                    cues: 'Focus on breathing and mobility'
                },
                {
                    name: 'Light Walk',
                    sets: 1,
                    reps: '20-30 min',
                    rest: 'none',
                    cues: 'Easy pace, stay moving'
                }
            ],
            completed: false
        }
    ],
    dietPlan: {
        dailyTargets: {
            calories: 2800,
            protein: 180,
            carbs: 280,
            fat: 90
        },
        meals: [
            {
                type: 'Breakfast',
                time: '7:00 AM',
                calories: 650,
                protein: 30,
                carbs: 80,
                fat: 25,
                logged: false,
                foods: [
                    { name: 'Greek Yogurt', amount: '200g' },
                    { name: 'Oatmeal', amount: '60g' },
                    { name: 'Banana', amount: '1 medium' },
                    { name: 'Almond Butter', amount: '1 tbsp' }
                ]
            },
            {
                type: 'Mid-Morning Snack',
                time: '10:00 AM',
                calories: 300,
                protein: 20,
                carbs: 25,
                fat: 15,
                logged: false,
                foods: [
                    { name: 'Protein Shake', amount: '1 scoop' },
                    { name: 'Apple', amount: '1 medium' }
                ]
            },
            {
                type: 'Lunch',
                time: '1:00 PM',
                calories: 700,
                protein: 45,
                carbs: 60,
                fat: 30,
                logged: false,
                foods: [
                    { name: 'Grilled Chicken Breast', amount: '150g' },
                    { name: 'Quinoa', amount: '80g' },
                    { name: 'Mixed Vegetables', amount: '150g' },
                    { name: 'Olive Oil', amount: '1 tbsp' }
                ]
            },
            {
                type: 'Afternoon Snack',
                time: '4:00 PM',
                calories: 350,
                protein: 25,
                carbs: 30,
                fat: 15,
                logged: false,
                foods: [
                    { name: 'Cottage Cheese', amount: '150g' },
                    { name: 'Mixed Nuts', amount: '30g' }
                ]
            },
            {
                type: 'Dinner',
                time: '7:00 PM',
                calories: 800,
                protein: 60,
                carbs: 85,
                fat: 25,
                logged: false,
                foods: [
                    { name: 'Salmon Fillet', amount: '150g' },
                    { name: 'Sweet Potato', amount: '200g' },
                    { name: 'Broccoli', amount: '150g' },
                    { name: 'Avocado', amount: '1/2 medium' }
                ]
            }
        ]
    },
    progress: {
        completedWorkouts: 0,
        totalWorkouts: 3,
        mealsLogged: 0,
        totalMeals: 5,
        streakDays: 0
    }
};