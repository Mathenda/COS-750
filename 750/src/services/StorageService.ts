// Service for localStorage operations (excludes story mode data)

import type { UserProgress } from '../models/ProgressModels'
import { createDefaultProgress } from '../models/ProgressModels'

const STORAGE_KEY = 'cos750_user_progress'

export class StorageService {
  private static instance: StorageService

  private constructor() {}

  static getInstance(): StorageService {
    if (!StorageService.instance) {
      StorageService.instance = new StorageService()
    }
    return StorageService.instance
  }

  /**
   * Load user progress from localStorage
   */
  loadProgress(): UserProgress {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        return JSON.parse(stored) as UserProgress
      }
    } catch (error) {
      console.error('Failed to load progress from localStorage:', error)
    }
    return createDefaultProgress()
  }

  /**
   * Save user progress to localStorage
   */
  saveProgress(progress: UserProgress): void {
    try {
      progress.lastUpdated = Date.now()
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch (error) {
      console.error('Failed to save progress to localStorage:', error)
    }
  }

  /**
   * Clear all progress data (excluding story mode)
   */
  clearProgress(): void {
    try {
      localStorage.removeItem(STORAGE_KEY)
      console.log('Progress data cleared successfully')
    } catch (error) {
      console.error('Failed to clear progress:', error)
    }
  }

  /**
   * Check if progress data exists
   */
  hasProgress(): boolean {
    return localStorage.getItem(STORAGE_KEY) !== null
  }
}

// Export singleton instance
export const storageService = StorageService.getInstance()
