// ViewModel for Dashboard - bridges data and UI

import { progressService } from '../services/ProgressService'
import { getTotalModules } from '../data/moduleData'

export interface DashboardMetrics {
  // Study time
  totalStudyTimeMinutes: number
  studyTimeFormatted: string
  
  // Modules and tasks
  completedModules: number
  totalModules: number
  completedTasks: number
  
  // Progress percentages
  moduleProgressPercentage: number
  quizPassPercentage: number
  
  // Quizzes
  quizzesPassed: number
  totalQuizzes: number
  
  // Activity streak
  currentStreak: number
  longestStreak: number
}

export class DashboardViewModel {
  private static instance: DashboardViewModel

  private constructor() {}

  static getInstance(): DashboardViewModel {
    if (!DashboardViewModel.instance) {
      DashboardViewModel.instance = new DashboardViewModel()
    }
    return DashboardViewModel.instance
  }

  /**
   * Get all dashboard metrics
   */
  getMetrics(): DashboardMetrics {
    const progress = progressService.getProgress()
    const totalModules = getTotalModules()
    const totalQuizzes = totalModules // One quiz per module
    
    // Get real-time study time including current session
    const totalStudyTimeMinutes = progressService.getTotalStudyTime()
    
    return {
      totalStudyTimeMinutes,
      studyTimeFormatted: this.formatStudyTime(totalStudyTimeMinutes),
      completedModules: progressService.getCompletedModulesCount(),
      totalModules,
      completedTasks: progress.totalTasksCompleted,
      moduleProgressPercentage: progressService.getModuleProgressPercentage(totalModules),
      quizPassPercentage: progressService.getQuizPassPercentage(totalQuizzes),
      quizzesPassed: progress.totalQuizzesPassed,
      totalQuizzes,
      currentStreak: progress.currentStreak,
      longestStreak: progress.longestStreak
    }
  }

  /**
   * Format study time into readable string
   */
  private formatStudyTime(minutes: number): string {
    if (minutes === 0) {
      return '0m'
    }
    
    if (minutes < 60) {
      return `${minutes}m`
    }
    
    const hours = Math.floor(minutes / 60)
    const remainingMinutes = minutes % 60
    
    if (remainingMinutes === 0) {
      return `${hours}h`
    }
    
    return `${hours}h ${remainingMinutes}m`
  }

  /**
   * Check if a module is completed
   */
  isModuleCompleted(moduleId: number): boolean {
    const progress = progressService.getProgress()
    return progress.moduleProgress[moduleId]?.completed || false
  }

  /**
   * Check if a task is completed
   */
  isTaskCompleted(moduleId: number, taskId: string): boolean {
    const progress = progressService.getProgress()
    const moduleProgress = progress.moduleProgress[moduleId]
    return moduleProgress?.completedTasks.includes(taskId) || false
  }

  /**
   * Get quiz status for a module
   */
  getQuizStatus(moduleId: number): { passed: boolean; score: number } {
    const progress = progressService.getProgress()
    const moduleProgress = progress.moduleProgress[moduleId]
    
    return {
      passed: moduleProgress?.quizPassed || false,
      score: moduleProgress?.quizScore || 0
    }
  }

  /**
   * Reset all progress
   */
  resetProgress(): void {
    progressService.resetProgress()
  }
}

// Export singleton instance
export const dashboardViewModel = DashboardViewModel.getInstance()
