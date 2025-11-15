// Data models for progress tracking

export interface ModuleProgress {
  moduleId: number
  completed: boolean
  completedTasks: string[]  // Task IDs
  quizPassed: boolean
  quizScore: number
  completedAt?: number  // Timestamp
  completionAnimationShown?: boolean  // Track if completion animation was shown
}

export interface StudySession {
  startTime: number
  endTime?: number
  moduleId?: number
  taskId?: string
}

export interface ActivityDay {
  date: string  // YYYY-MM-DD format
  tasksCompleted: number
  minutesSpent: number
}

export interface UserProgress {
  // Study time tracking
  totalStudyTimeMinutes: number
  currentSession?: StudySession
  
  // Module and task tracking
  moduleProgress: { [moduleId: number]: ModuleProgress }
  totalTasksCompleted: number
  
  // Quiz tracking
  totalQuizzesPassed: number
  
  // Activity streak
  activityHistory: ActivityDay[]
  currentStreak: number
  longestStreak: number
  
  // Last updated timestamp
  lastUpdated: number
}

export const createDefaultProgress = (): UserProgress => ({
  totalStudyTimeMinutes: 0,
  currentSession: undefined,
  moduleProgress: {},
  totalTasksCompleted: 0,
  totalQuizzesPassed: 0,
  activityHistory: [],
  currentStreak: 0,
  longestStreak: 0,
  lastUpdated: Date.now()
})
