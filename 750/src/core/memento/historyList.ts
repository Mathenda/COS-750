import type { StoryCheckpoint } from './storyEngine'

// Caretaker - manages mementos without knowing their internal structure
export class HistoryList {
  private checkpoints: StoryCheckpoint[] = []
  private maxCheckpoints: number = 3 // Limit to 3 latest snapshots

  constructor() {
    // Listen for story reset to clear all checkpoints
    window.addEventListener('storyReset', () => {
      this.clearHistory()
    })
    
    // Listen for checkpoint restoration to remove future checkpoints (stack behavior)
    window.addEventListener('checkpointRestored', (event: any) => {
      this.removeCheckpointsAfter(event.detail.timestamp)
    })
  }

  // Add a new checkpoint to the history
  public addCheckpoint(checkpoint: StoryCheckpoint): void {
    // Check if a checkpoint with the same title (chapter ID + title) already exists
    const existingIndex = this.checkpoints.findIndex(cp => cp.title === checkpoint.title)
    
    if (existingIndex !== -1) {
      // Replace the existing checkpoint with the new one (same chapter, updated state)
      console.log(`[CARETAKER] Replacing existing checkpoint: ${checkpoint.title}`)
      this.checkpoints[existingIndex] = checkpoint
      this.notifyHistoryChanged()
      return
    }
    
    this.checkpoints.push(checkpoint)
    
    // Remove oldest checkpoints if we exceed the limit
    if (this.checkpoints.length > this.maxCheckpoints) {
      this.checkpoints.shift()
    }

    this.notifyHistoryChanged()
  }

  // Get all checkpoints (read-only)
  public getCheckpoints(): readonly StoryCheckpoint[] {
    return [...this.checkpoints]
  }

  // Get a specific checkpoint by index
  public getCheckpoint(index: number): StoryCheckpoint | undefined {
    if (index >= 0 && index < this.checkpoints.length) {
      return this.checkpoints[index]
    }
    return undefined
  }

  // Remove a checkpoint
  public removeCheckpoint(index: number): boolean {
    if (index >= 0 && index < this.checkpoints.length) {
      this.checkpoints.splice(index, 1)
      this.notifyHistoryChanged()
      return true
    }
    return false
  }

  // Clear all checkpoints
  public clearHistory(): void {
    this.checkpoints = []
    this.notifyHistoryChanged()
  }

  // Remove all checkpoints after a given timestamp (stack behavior when restoring)
  public removeCheckpointsAfter(timestamp: number): void {
    const initialCount = this.checkpoints.length
    this.checkpoints = this.checkpoints.filter(cp => cp.timestamp <= timestamp)
    
    // Only notify if we actually removed checkpoints
    if (this.checkpoints.length < initialCount) {
      console.log(`[CARETAKER] Removed ${initialCount - this.checkpoints.length} future checkpoints`)
      this.notifyHistoryChanged()
    }
  }

  // Get the number of checkpoints
  public getCheckpointCount(): number {
    return this.checkpoints.length
  }

  // Get the most recent checkpoint
  public getLatestCheckpoint(): StoryCheckpoint | undefined {
    return this.checkpoints[this.checkpoints.length - 1]
  }

  // Check if a checkpoint can be accessed (demonstration of encapsulation)
  public canAccessCheckpointData(checkpoint: StoryCheckpoint): boolean {
    // The Caretaker (HistoryList) cannot access the internal state of the Memento
    // It can only see public properties like timestamp and title
    try {
      // This demonstrates that we can access public properties
      console.log('Accessible:', checkpoint.timestamp, checkpoint.title)
      
      // But we cannot access private properties like chapter, inventory, etc.
      // This would cause a TypeScript error if attempted:
      // const chapter = checkpoint.chapter // Error: Property 'chapter' does not exist
      
      return true
    } catch (error) {
      return false
    }
  }

  // Format checkpoint for display
  public formatCheckpointDisplay(checkpoint: StoryCheckpoint): string {
    const date = new Date(checkpoint.timestamp)
    const timeString = date.toLocaleTimeString()
    return `${timeString} - ${checkpoint.title}`
  }

  // Notify listeners of history changes (for UI updates)
  private notifyHistoryChanged(): void {
    window.dispatchEvent(new CustomEvent('historyChanged', {
      detail: {
        checkpoints: this.getCheckpoints(),
        count: this.getCheckpointCount()
      }
    }))
  }
}