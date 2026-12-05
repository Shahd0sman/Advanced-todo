export const MOCK_PROGRESS_STATS = {
  level: 7,
  currentXp: 1420,
  nextLevelXp: 2000,
  completedTasks: 48,
  focusHours: 32.5,
  currentStreak: 6,
}

export const RANK_SYSTEM = [
  { id: 'beginner', name: 'Beginner', minLevel: 1 },
  { id: 'rookie', name: 'Rookie', minLevel: 3 },
  { id: 'dedicated', name: 'Dedicated', minLevel: 6 },
  { id: 'scholar', name: 'Scholar', minLevel: 10 },
  { id: 'mastermind', name: 'Mastermind', minLevel: 15 },
  { id: 'legend', name: 'Productivity Legend', minLevel: 22 },
]

export const MOCK_ACHIEVEMENTS = [
  {
    id: 'first-step',
    title: 'First Page',
    description: 'Complete your very first study task.',
    xp: 50,
    unlocked: true,
    icon: 'book',
  },
  {
    id: 'clock-starter',
    title: 'Tick Tock Focus',
    description: 'Finish 5 Pomodoro sessions in one week.',
    xp: 120,
    unlocked: true,
    icon: 'clock',
  },
  {
    id: 'streak-5',
    title: 'Cozy Habit',
    description: 'Maintain a 5-day study streak.',
    xp: 200,
    unlocked: true,
    icon: 'flame',
  },
  {
    id: 'early-owl',
    title: 'Morning Brew',
    description: 'Start a focus session before 9:00 AM.',
    xp: 150,
    unlocked: true,
    icon: 'coffee',
  },
  {
    id: 'task-50',
    title: 'Desk Organizer',
    description: 'Complete 50 tasks in your study room.',
    xp: 300,
    unlocked: false,
    icon: 'check',
  },
  {
    id: 'scholar-rank',
    title: 'Rising Scholar',
    description: 'Reach Level 10 and unlock Scholar rank.',
    xp: 500,
    unlocked: false,
    icon: 'trophy',
  },
]
