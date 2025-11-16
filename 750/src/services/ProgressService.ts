// Service for progress tracking business logic

import type { UserProgress, ModuleProgress, StudySession } from '../models/ProgressModels'
import { storageService } from './StorageService'

export class ProgressService {
  private static instance: ProgressService
  private progress: UserProgress
  private sessionCheckInterval?: number

  private constructor() {
    this.progress = storageService.loadProgress()
    this.initializeSessionTracking()
  }

  static getInstance(): ProgressService {
    if (!ProgressService.instance) {
      ProgressService.instance = new ProgressService()
    }
    return ProgressService.instance
  }

  /**
   * Get current progress data (returns deep copy)
   */
  getProgress(): UserProgress {
    return JSON.parse(JSON.stringify(this.progress))
  }

  /**
   * Initialize session tracking with visibility change detection
   */
  private initializeSessionTracking(): void {
    // Track visibility changes to pause/resume sessions
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pauseSession()
      } else {
        this.resumeSession()
      }
    })

    // Periodic check to update study time (every minute)
    this.sessionCheckInterval = window.setInterval(() => {
      this.updateSessionTime()
    }, 60000) // 60 seconds
  }

  /**
   * Start a new study session (with deduplication)
   */
  startSession(moduleId?: number, taskId?: string): void {
    // Check if there's already an active session with the same context
    if (this.progress.currentSession && !this.progress.currentSession.endTime) {
      const currentSession = this.progress.currentSession
      
      // If it's the same module/task, don't create a new session (deduplication)
      if (currentSession.moduleId === moduleId && currentSession.taskId === taskId) {
        return
      }
      
      // Different context - end previous session first
      this.endSession()
    }

    const session: StudySession = {
      startTime: Date.now(),
      moduleId,
      taskId
    }

    this.progress.currentSession = session
    this.save()
  }

  /**
   * Check if there's an active session
   */
  hasActiveSession(): boolean {
    return !!this.progress.currentSession && !this.progress.currentSession.endTime
  }

  /**
   * End current study session
   */
  endSession(): void {
    if (!this.progress.currentSession) return

    const session = this.progress.currentSession
    session.endTime = Date.now()

    // Calculate minutes spent
    const minutesSpent = Math.floor((session.endTime - session.startTime) / 60000)
    this.progress.totalStudyTimeMinutes += minutesSpent

    // Update today's activity
    this.updateTodayActivity(0, minutesSpent)

    this.progress.currentSession = undefined
    this.save()
  }

  /**
   * Pause current session (on visibility change)
   */
  private pauseSession(): void {
    if (!this.progress.currentSession || this.progress.currentSession.endTime) return
    
    const session = this.progress.currentSession
    const pauseTime = Date.now()
    const minutesSpent = Math.floor((pauseTime - session.startTime) / 60000)
    
    this.progress.totalStudyTimeMinutes += minutesSpent
    this.updateTodayActivity(0, minutesSpent)
    
    session.endTime = pauseTime
    this.save()
  }

  /**
   * Resume session (on visibility change)
   */
  private resumeSession(): void {
    if (!this.progress.currentSession) return
    
    // Start a new session segment
    const session: StudySession = {
      startTime: Date.now(),
      moduleId: this.progress.currentSession.moduleId,
      taskId: this.progress.currentSession.taskId
    }
    
    this.progress.currentSession = session
    this.save()
  }

  /**
   * Get total study time including current active session
   */
  getTotalStudyTime(): number {
    let total = this.progress.totalStudyTimeMinutes
    
    // Add time from current active session
    if (this.progress.currentSession && !this.progress.currentSession.endTime) {
      const now = Date.now()
      const sessionMinutes = Math.floor((now - this.progress.currentSession.startTime) / 60000)
      total += sessionMinutes
    }
    
    return total
  }

  /**
   * Update session time periodically
   */
  private updateSessionTime(): void {
    if (!this.progress.currentSession || this.progress.currentSession.endTime) return
    if (document.hidden) return // Don't count time when tab is hidden

    const session = this.progress.currentSession
    const now = Date.now()
    const minutesSpent = Math.floor((now - session.startTime) / 60000)

    if (minutesSpent > 0) {
      this.progress.totalStudyTimeMinutes += minutesSpent
      this.updateTodayActivity(0, minutesSpent)
      
      // Reset session start time
      session.startTime = now
      this.save()
    }
  }

  /**
   * Mark a task as completed
   */
  completeTask(moduleId: number, taskId: string): void {
    const moduleProgress = this.getOrCreateModuleProgress(moduleId)

    if (!moduleProgress.completedTasks.includes(taskId)) {
      moduleProgress.completedTasks.push(taskId)
      this.progress.totalTasksCompleted++
      
      // Update today's activity
      this.updateTodayActivity(1, 0)
      
      this.save()
    }
  }

  /**
   * Mark a task as incomplete (undo completion)
   */
  uncompleteTask(moduleId: number, taskId: string): void {
    const moduleProgress = this.getOrCreateModuleProgress(moduleId)

    const index = moduleProgress.completedTasks.indexOf(taskId)
    if (index > -1) {
      moduleProgress.completedTasks.splice(index, 1)
      this.progress.totalTasksCompleted = Math.max(0, this.progress.totalTasksCompleted - 1)
      
      // Update today's activity (decrement tasks)
      this.updateTodayActivity(-1, 0)
      
      this.save()
    }
  }

  /**
   * Record quiz completion
   */
  completeQuiz(moduleId: number, passed: boolean, score: number): void {
    const moduleProgress = this.getOrCreateModuleProgress(moduleId)

    // Prevent retaking if already passed
    if (moduleProgress.quizPassed) {
      console.log(`Quiz for module ${moduleId} already passed. Retaking prevented.`)
      return
    }

    moduleProgress.quizPassed = passed
    moduleProgress.quizScore = score

    if (passed) {
      this.progress.totalQuizzesPassed++
    }

    this.save()
  }

  /**
   * Mark a module as completed
   */
  completeModule(moduleId: number): void {
    const moduleProgress = this.getOrCreateModuleProgress(moduleId)

    if (!moduleProgress.completed) {
      moduleProgress.completed = true
      moduleProgress.completedAt = Date.now()
      this.save()
    }
  }

  /**
   * Mark that completion animation has been shown for a module
   */
  markCompletionAnimationShown(moduleId: number): void {
    const moduleProgress = this.getOrCreateModuleProgress(moduleId)
    moduleProgress.completionAnimationShown = true
    this.save()
  }

  /**
   * Check if completion animation has been shown for a module
   */
  hasShownCompletionAnimation(moduleId: number): boolean {
    const moduleProgress = this.progress.moduleProgress[moduleId]
    return moduleProgress?.completionAnimationShown || false
  }

  /**
   * Get or create module progress
   */
  private getOrCreateModuleProgress(moduleId: number): ModuleProgress {
    if (!this.progress.moduleProgress[moduleId]) {
      this.progress.moduleProgress[moduleId] = {
        moduleId,
        completed: false,
        completedTasks: [],
        quizPassed: false,
        quizScore: 0
      }
    }
    return this.progress.moduleProgress[moduleId]
  }

  /**
   * Update today's activity and calculate streaks
   */
  private updateTodayActivity(tasksCompleted: number, minutesSpent: number): void {
    const today = this.getTodayDateString()
    let todayActivity = this.progress.activityHistory.find(a => a.date === today)

    if (!todayActivity) {
      todayActivity = {
        date: today,
        tasksCompleted: 0,
        minutesSpent: 0
      }
      this.progress.activityHistory.push(todayActivity)
    }

    // Ensure values don't go negative
    todayActivity.tasksCompleted = Math.max(0, todayActivity.tasksCompleted + tasksCompleted)
    todayActivity.minutesSpent = Math.max(0, todayActivity.minutesSpent + minutesSpent)

    // Recalculate streaks
    this.calculateStreaks()
  }

  /**
   * Calculate current and longest streaks
   */
  private calculateStreaks(): void {
    if (this.progress.activityHistory.length === 0) {
      this.progress.currentStreak = 0
      this.progress.longestStreak = 0
      return
    }

    // Sort by date descending
    const sorted = [...this.progress.activityHistory]
      .filter(day => day.tasksCompleted > 0) // Only count days with tasks
      .sort((a, b) => b.date.localeCompare(a.date))

    if (sorted.length === 0) {
      this.progress.currentStreak = 0
      this.progress.longestStreak = 0
      return
    }

    let currentStreak = 0
    let tempStreak = 1
    let longestStreak = 1
    let expectedDate = new Date()
    let isCurrentStreakActive = true

    // Calculate current streak starting from today
    for (let i = 0; i < sorted.length; i++) {
      const activity = sorted[i]
      const activityDate = new Date(activity.date)
      const expectedDateStr = this.formatDate(expectedDate)

      if (activity.date === expectedDateStr) {
        if (isCurrentStreakActive) {
          currentStreak++
        }
        tempStreak++
        longestStreak = Math.max(longestStreak, tempStreak)
        
        // Move to previous day
        expectedDate.setDate(expectedDate.getDate() - 1)
      } else {
        // Gap found - current streak ends
        isCurrentStreakActive = false
        
        // Check if next activity continues a different streak
        const prevActivity = sorted[i - 1]
        if (prevActivity) {
          const prevDate = new Date(prevActivity.date)
          prevDate.setDate(prevDate.getDate() - 1)
          
          if (activity.date === this.formatDate(prevDate)) {
            // Continuous streak continues
            tempStreak++
          } else {
            // New streak starts
            longestStreak = Math.max(longestStreak, tempStreak)
            tempStreak = 1
          }
        }
        
        expectedDate = new Date(activityDate)
        expectedDate.setDate(expectedDate.getDate() - 1)
      }
    }

    // Final check for longest streak
    longestStreak = Math.max(longestStreak, tempStreak)

    this.progress.currentStreak = currentStreak
    this.progress.longestStreak = Math.max(this.progress.longestStreak, longestStreak)
  }

  /**
   * Get today's date in YYYY-MM-DD format
   */
  private getTodayDateString(): string {
    return this.formatDate(new Date())
  }

  /**
   * Format date to YYYY-MM-DD
   */
  private formatDate(date: Date): string {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  /**
   * Get number of completed modules
   */
  getCompletedModulesCount(): number {
    return Object.values(this.progress.moduleProgress).filter(m => m.completed).length
  }

  /**
   * Get module progress percentage (0-100)
   */
  getModuleProgressPercentage(totalModules: number): number {
    const completed = this.getCompletedModulesCount()
    return totalModules > 0 ? Math.round((completed / totalModules) * 100) : 0
  }

  /**
   * Get quiz pass percentage (0-100)
   */
  getQuizPassPercentage(totalQuizzes: number): number {
    const passed = this.progress.totalQuizzesPassed
    return totalQuizzes > 0 ? Math.round((passed / totalQuizzes) * 100) : 0
  }

  /**
   * Reset all progress (for debugging/testing)
   */
  resetProgress(): void {
    // Clear interval
    if (this.sessionCheckInterval) {
      clearInterval(this.sessionCheckInterval)
    }

    // Clear storage
    storageService.clearProgress()
    
    // Reload fresh progress
    this.progress = storageService.loadProgress()
    
    // Reinitialize
    this.initializeSessionTracking()
  }

  /**
   * Save progress to storage and notify listeners
   */
  private save(): void {
    storageService.saveProgress(this.progress)
    // Dispatch event for UI updates
    window.dispatchEvent(new CustomEvent('progressUpdated', {
      detail: { ...this.progress }
    }))
  }

  /**
   * Cleanup on destroy
   */
  destroy(): void {
    this.endSession()
    if (this.sessionCheckInterval) {
      clearInterval(this.sessionCheckInterval)
    }
  }
}

// Export singleton instance
export const progressService = ProgressService.getInstance()
