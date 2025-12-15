/**
 * @typedef {'male'|'female'|'unknown'} Sex
 */

/**
 * @typedef {Object} MacroTargets
 * @property {number} calories
 * @property {number} proteinG
 * @property {number} carbsG
 * @property {number} fatG
 * @property {number} bmr
 * @property {number} tdee
 * @property {number} activityMultiplier
 * @property {'cut'|'recomp'|'bulk'} phase
 */

/**
 * @typedef {Object} Meal
 * @property {string} name
 * @property {number} calories
 * @property {{ proteinG: number, carbsG: number, fatG: number }} macros
 * @property {string[]} templateFoods
 */

/**
 * @typedef {Object} DietDay
 * @property {string} dayOfWeek
 * @property {boolean} isTrainingDay
 * @property {MacroTargets} macroTargets
 * @property {Meal[]} meals
 */

/**
 * @typedef {Object} WorkoutExercise
 * @property {string} name
 * @property {number} sets
 * @property {string} reps
 * @property {number} restSeconds
 * @property {string=} notes
 */

/**
 * @typedef {Object} Conditioning
 * @property {'none'|'liss'|'intervals'|'steady'} type
 * @property {number} durationMinutes
 * @property {'easy'|'moderate'|'hard'} intensity
 * @property {string} notes
 */

/**
 * @typedef {Object} WorkoutDay
 * @property {string} dayOfWeek
 * @property {boolean} isTrainingDay
 * @property {string} focus
 * @property {WorkoutExercise[]} exercises
 * @property {Conditioning|null} conditioning
 * @property {string[]} notes
 */

/**
 * @typedef {Object} GeneratedPlan
 * @property {Date} weekStart
 * @property {MacroTargets} macroTargets
 * @property {WorkoutDay[]} workout
 * @property {DietDay[]} diet
 * @property {Date} generatedAt
 */

const DAY_NAMES = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']

function roundToNearest(value, step) {
  return Math.round(value / step) * step
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function startOfWeekMonday(date) {
  const d = new Date(date)
  const day = d.getDay()
  const diff = (day + 6) % 7
  d.setDate(d.getDate() - diff)
  d.setHours(0, 0, 0, 0)
  return d
}

function normalizeSex(gender) {
  const g = String(gender ?? '').trim().toLowerCase()
  if (g.startsWith('f')) return 'female'
  if (g.startsWith('m')) return 'male'
  return 'unknown'
}

function normalizeHeightCm(height, unitSystem) {
  const h = Number(height)
  if (!Number.isFinite(h) || h <= 0) return 170

  if (unitSystem === 'IMPERIAL') {
    if (h <= 8) return h * 12 * 2.54
    if (h <= 96) return h * 2.54
    return h
  }

  if (h <= 3) return h * 100
  if (h <= 100) return h * 2.54
  return h
}

function normalizeWeightKg(weight, unitSystem) {
  const w = Number(weight)
  if (!Number.isFinite(w) || w <= 0) return 70

  if (unitSystem === 'IMPERIAL') {
    if (w <= 200) return w / 2.2046226218
    if (w <= 400) return w / 2.2046226218
    return w
  }

  if (w <= 90 && w > 20) return w
  if (w > 90 && w <= 250) return w
  if (w > 250) return w / 2.2046226218
  return w
}

/**
 * Mifflin–St Jeor equation.
 * @param {{ sex: Sex, age: number, heightCm: number, weightKg: number }} params
 */
export function calculateBmr({ sex, age, heightCm, weightKg }) {
  const safeAge = clamp(Number(age) || 30, 14, 90)
  const safeHeight = clamp(Number(heightCm) || 170, 120, 230)
  const safeWeight = clamp(Number(weightKg) || 70, 35, 250)

  const base = 10 * safeWeight + 6.25 * safeHeight - 5 * safeAge
  if (sex === 'female') return base - 161
  if (sex === 'male') return base + 5
  return base - 78
}

export function activityMultiplierFromFrequency(frequency) {
  const f = clamp(Math.round(Number(frequency) || 0), 0, 14)
  if (f <= 0) return 1.2
  if (f <= 2) return 1.375
  if (f <= 4) return 1.55
  if (f <= 6) return 1.725
  return 1.9
}

export function calculateTdee(bmr, activityMultiplier) {
  return Number(bmr) * Number(activityMultiplier)
}

function phaseFromGoal(goal) {
  switch (goal) {
    case 'LOSE_WEIGHT':
      return 'cut'
    case 'GAIN_MUSCLE':
      return 'bulk'
    case 'IMPROVE_STAMINA':
      return 'recomp'
    case 'MAINTAIN':
    default:
      return 'recomp'
  }
}

/**
 * @param {{
 *   tdee: number,
 *   bmr: number,
 *   activityMultiplier: number,
 *   goal: string,
 *   weightKg: number
 * }} params
 * @returns {MacroTargets}
 */
export function splitMacros({ tdee, bmr, activityMultiplier, goal, weightKg }) {
  const phase = phaseFromGoal(goal)

  const calorieFactor = phase === 'cut' ? 0.82 : phase === 'bulk' ? 1.1 : 1.0
  const calories = roundToNearest(tdee * calorieFactor, 25)

  const proteinPerKg = phase === 'bulk' ? 1.8 : phase === 'cut' ? 2.0 : 1.9
  const fatPerKg = phase === 'cut' ? 0.75 : 0.9

  const proteinG = Math.round(clamp(weightKg, 35, 250) * proteinPerKg)
  let fatG = Math.round(clamp(weightKg, 35, 250) * fatPerKg)

  const usedCalories = proteinG * 4 + fatG * 9
  let carbsG = Math.round((calories - usedCalories) / 4)

  if (carbsG < 60) {
    const targetCarb = 60
    const extraCaloriesNeeded = (targetCarb - carbsG) * 4
    fatG = Math.max(30, Math.round((usedCalories - extraCaloriesNeeded - proteinG * 4) / 9))
    carbsG = targetCarb
  }

  return {
    calories,
    proteinG,
    carbsG,
    fatG,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    activityMultiplier,
    phase
  }
}

function parseSelectedDays(selectedDays) {
  if (!Array.isArray(selectedDays)) return undefined

  /** @type {number[]} */
  const days = []
  for (const d of selectedDays) {
    if (Number.isInteger(d)) {
      days.push(clamp(d, 0, 6))
      continue
    }

    const s = String(d).trim().toLowerCase()
    const idx = DAY_NAMES.indexOf(s)
    if (idx !== -1) days.push(idx)

    const short = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'].indexOf(s.slice(0, 3))
    if (short !== -1) days.push(short)
  }

  const unique = [...new Set(days)]
  unique.sort((a, b) => a - b)
  return unique.length ? unique : undefined
}

function suggestedTrainingDays(frequency) {
  const f = clamp(Math.round(Number(frequency) || 3), 1, 7)
  switch (f) {
    case 1:
      return [1]
    case 2:
      return [1, 4]
    case 3:
      return [1, 3, 5]
    case 4:
      return [1, 2, 4, 6]
    case 5:
      return [1, 2, 4, 5, 6]
    case 6:
      return [1, 2, 3, 5, 6, 0]
    case 7:
    default:
      return [0, 1, 2, 3, 4, 5, 6]
  }
}

function focusSequence(trainingDaysCount) {
  const n = clamp(trainingDaysCount, 1, 7)
  if (n === 1) return ['Full Body']
  if (n === 2) return ['Upper', 'Lower']
  if (n === 3) return ['Push', 'Pull', 'Legs']
  if (n === 4) return ['Upper', 'Lower', 'Upper', 'Lower']
  if (n === 5) return ['Push', 'Pull', 'Legs', 'Upper', 'Lower']
  return ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs', 'Full Body'].slice(0, n)
}

function repScheme({ phase, age }) {
  const older = age >= 50
  if (phase === 'cut') return older ? { sets: 3, reps: '8-12', rest: 90 } : { sets: 3, reps: '6-10', rest: 90 }
  if (phase === 'bulk') return older ? { sets: 3, reps: '8-12', rest: 120 } : { sets: 4, reps: '8-12', rest: 120 }
  return older ? { sets: 3, reps: '10-15', rest: 75 } : { sets: 3, reps: '8-12', rest: 90 }
}

function exercisesForFocus(focus) {
  switch (focus) {
    case 'Push':
      return ['Bench Press', 'Overhead Press', 'Incline Dumbbell Press', 'Lateral Raise', 'Triceps Pressdown']
    case 'Pull':
      return ['Lat Pulldown / Pull-up', 'Barbell Row', 'Romanian Deadlift', 'Face Pull', 'Biceps Curl']
    case 'Legs':
      return ['Squat (or Leg Press)', 'Romanian Deadlift', 'Walking Lunge', 'Leg Curl', 'Calf Raise']
    case 'Upper':
      return ['Bench Press', 'Lat Pulldown', 'Seated Row', 'Overhead Press', 'Lateral Raise', 'Biceps Curl', 'Triceps Pressdown']
    case 'Lower':
      return ['Squat (or Hack Squat)', 'Romanian Deadlift', 'Split Squat', 'Leg Curl', 'Calf Raise', 'Plank']
    case 'Full Body':
    default:
      return ['Squat (or Goblet Squat)', 'Bench Press (or Push-up)', 'Row', 'Romanian Deadlift', 'Overhead Press', 'Plank']
  }
}

function conditioningRecommendation({ sex, age, phase }) {
  if (phase === 'bulk') {
    return {
      type: 'steady',
      durationMinutes: age >= 50 ? 20 : 15,
      intensity: 'easy',
      notes: 'Light cardio to support recovery (zone 2).'
    }
  }

  if (age >= 50) {
    return {
      type: 'liss',
      durationMinutes: 30,
      intensity: 'easy',
      notes: 'Low-impact cardio (incline walk, bike) + 5–10 min mobility.'
    }
  }

  if (sex === 'female') {
    return {
      type: 'steady',
      durationMinutes: 25,
      intensity: 'moderate',
      notes: 'Steady cardio (bike/row/walk). Finish with core work if time.'
    }
  }

  return {
    type: 'intervals',
    durationMinutes: 15,
    intensity: 'hard',
    notes: 'Short intervals (e.g., 10x30s hard / 60s easy).'
  }
}

/**
 * @param {{
 *   selectedDays?: Array<string|number>,
 *   frequency?: number,
 *   phase: 'cut'|'recomp'|'bulk',
 *   age: number,
 *   sex: Sex
 * }} params
 * @returns {WorkoutDay[]}
 */
export function generateWorkoutWeek({ selectedDays, frequency, phase, age, sex }) {
  const parsedSelected = parseSelectedDays(selectedDays)
  const trainingDays = parsedSelected ?? suggestedTrainingDays(frequency)
  const trainingSet = new Set(trainingDays)

  const focuses = focusSequence(trainingDays.length)
  const scheme = repScheme({ phase, age })

  /** @type {WorkoutDay[]} */
  const week = []

  let focusIndex = 0
  const conditioning = conditioningRecommendation({ sex, age, phase })
  let conditioningSlots = phase === 'cut' ? 2 : phase === 'recomp' ? 2 : 1

  for (let dayIdx = 0; dayIdx < 7; dayIdx++) {
    const dayOfWeek = DAY_NAMES[dayIdx]
    const isTrainingDay = trainingSet.has(dayIdx)

    if (!isTrainingDay) {
      week.push({
        dayOfWeek,
        isTrainingDay: false,
        focus: 'Rest / Recovery',
        exercises: [],
        conditioning: conditioningSlots > 0 ? conditioning : null,
        notes: conditioningSlots > 0 ? ['Keep intensity controlled and finish feeling better than you started.'] : ['Prioritize sleep, steps, and mobility.']
      })
      conditioningSlots = Math.max(0, conditioningSlots - 1)
      continue
    }

    const focus = focuses[focusIndex] ?? focuses[focuses.length - 1]
    focusIndex += 1

    const exerciseNames = exercisesForFocus(focus)
    const exercises = exerciseNames.map((name, idx) => ({
      name,
      sets: idx === 0 ? scheme.sets : Math.max(2, scheme.sets - 1),
      reps: scheme.reps,
      restSeconds: scheme.rest,
      notes: idx === 0 ? 'Use a controlled tempo. Leave ~1–2 reps in reserve.' : undefined
    }))

    const dayNotes = ['5–10 min warm-up (easy cardio + ramp-up sets).', 'Finish with 5 min of easy cooldown and light stretching.']
    if (age >= 50) dayNotes.push('If joints feel beat up, swap barbell moves for machines and keep reps at the top of the range.')

    week.push({
      dayOfWeek,
      isTrainingDay: true,
      focus,
      exercises,
      conditioning: null,
      notes: dayNotes
    })
  }

  return week
}

function distributeMacros(macroTargets, isTrainingDay) {
  const base = [0.25, 0.3, 0.15, 0.3]
  if (!isTrainingDay) return base

  return [0.22, 0.32, 0.14, 0.32]
}

function mealTemplates(sex) {
  const protein = sex === 'female' ? ['Greek yogurt', 'eggs', 'salmon', 'tofu'] : ['eggs', 'chicken', 'lean beef', 'whey protein']
  return {
    Breakfast: ['Oats', ...protein.slice(0, 2), 'berries'],
    Lunch: ['Lean protein', 'rice/potatoes', 'big salad', 'olive oil'],
    Snack: ['Fruit', 'protein shake', 'nuts (small portion)'],
    Dinner: ['Lean protein', 'vegetables', 'carbs as needed', 'yogurt/cottage cheese']
  }
}

/**
 * @param {{ dayOfWeek: string, isTrainingDay: boolean, macroTargets: MacroTargets, sex: Sex }} params
 * @returns {DietDay}
 */
export function generateDietDay({ dayOfWeek, isTrainingDay, macroTargets, sex }) {
  const ratios = distributeMacros(macroTargets, isTrainingDay)
  const templateFoods = mealTemplates(sex)

  const meals = ['Breakfast', 'Lunch', 'Snack', 'Dinner'].map((name, idx) => {
    const ratio = ratios[idx]
    const calories = Math.round(macroTargets.calories * ratio)

    const proteinG = Math.round(macroTargets.proteinG * ratio)
    const carbsG = Math.round(macroTargets.carbsG * ratio)
    const fatG = Math.round(macroTargets.fatG * ratio)

    return {
      name,
      calories,
      macros: { proteinG, carbsG, fatG },
      templateFoods: templateFoods[name] ?? []
    }
  })

  return {
    dayOfWeek,
    isTrainingDay,
    macroTargets,
    meals
  }
}

/**
 * @param {{ workout: WorkoutDay[], macroTargets: MacroTargets, sex: Sex }} params
 * @returns {DietDay[]}
 */
export function generateDietWeek({ workout, macroTargets, sex }) {
  const trainingMap = new Map(workout.map((d) => [d.dayOfWeek, d.isTrainingDay]))
  return workout.map((d) =>
    generateDietDay({
      dayOfWeek: d.dayOfWeek,
      isTrainingDay: Boolean(trainingMap.get(d.dayOfWeek)),
      macroTargets,
      sex
    })
  )
}

/**
 * Main entry point.
 * @param {{
 *   age?: number,
 *   height?: number,
 *   weight?: number,
 *   gender?: string,
 *   unitSystem?: 'METRIC'|'IMPERIAL',
 *   goal?: string,
 *   frequency?: number
 * }} profile
 * @param {{ selectedDays?: Array<string|number> }=} options
 * @returns {GeneratedPlan}
 */
export function generatePlan(profile, options = {}) {
  const unitSystem = profile.unitSystem ?? 'METRIC'
  const sex = normalizeSex(profile.gender)
  const age = clamp(Number(profile.age) || 30, 14, 90)
  const heightCm = normalizeHeightCm(profile.height, unitSystem)
  const weightKg = normalizeWeightKg(profile.weight, unitSystem)

  const frequency = clamp(Math.round(Number(profile.frequency) || 3), 1, 7)
  const activityMultiplier = activityMultiplierFromFrequency(frequency)
  const bmr = calculateBmr({ sex, age, heightCm, weightKg })
  const tdee = calculateTdee(bmr, activityMultiplier)

  const macroTargets = splitMacros({ tdee, bmr, activityMultiplier, goal: profile.goal, weightKg })

  const workout = generateWorkoutWeek({
    selectedDays: options.selectedDays,
    frequency,
    phase: macroTargets.phase,
    age,
    sex
  })

  const diet = generateDietWeek({ workout, macroTargets, sex })

  return {
    weekStart: startOfWeekMonday(new Date()),
    generatedAt: new Date(),
    macroTargets,
    workout,
    diet
  }
}
