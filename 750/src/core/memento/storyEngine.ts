// Memento interface - encapsulates the state
export interface StoryCheckpoint {
  readonly timestamp: number
  readonly title: string
  // The actual state data is encapsulated and only accessible to StoryEngine
  restore(engine: StoryEngine): void
}

// Concrete Memento implementation
class ConcreteStoryCheckpoint implements StoryCheckpoint {
  public readonly timestamp: number
  public readonly title: string
  
  // Private state that only StoryEngine can access
  private readonly chapter: number
  private readonly playerInventory: string[]
  private readonly choicesMade: number[]
  private readonly playerName: string

  constructor(
    chapter: number, 
    playerInventory: string[], 
    choicesMade: number[], 
    playerName: string,
    title: string
  ) {
    this.timestamp = Date.now()
    this.title = title
    this.chapter = chapter
    this.playerInventory = [...playerInventory] // Deep copy
    this.choicesMade = [...choicesMade] // Deep copy
    this.playerName = playerName
  }

  // Only StoryEngine can call this method to restore state
  public restore(engine: StoryEngine): void {
    engine.restoreFromCheckpoint(
      this.chapter,
      this.playerInventory,
      this.choicesMade,
      this.playerName
    )
  }
}

// Story data structure
export interface StoryChapter {
  id: number
  title: string
  text: string
  choices: Array<{
    text: string
    nextChapter: number
    requiredItem?: string
    giveItem?: string
  }>
  isEnding?: boolean
}

// Originator - manages its state and creates mementos
export class StoryEngine {
  private chapter: number = 1
  private playerInventory: string[] = []
  private choicesMade: number[] = []
  private playerName: string = 'Adventurer'
  
  // Sample story data - in a real app this might come from a file/API
  private readonly storyData: Map<number, StoryChapter> = new Map([
    [1, {
      id: 1,
      title: "The Mysterious Forest",
      text: "You stand at the edge of a dark forest. Ancient trees tower above you, their branches creating a canopy that blocks most sunlight. You hear strange sounds coming from within.",
      choices: [
        { text: "Enter the forest carefully", nextChapter: 2 },
        { text: "Look for another path around", nextChapter: 3 },
        { text: "Call out to see if anyone responds", nextChapter: 4 }
      ]
    }],
    [2, {
      id: 2,
      title: "Deep in the Woods",
      text: "As you venture deeper into the forest, you discover an old wooden chest hidden behind some bushes. It appears to be unlocked.",
      choices: [
        { text: "Open the chest", nextChapter: 5, giveItem: "Ancient Key" },
        { text: "Ignore it and keep walking", nextChapter: 6 },
        { text: "Examine it more carefully first", nextChapter: 7 }
      ]
    }],
    [3, {
      id: 3,
      title: "The Winding Path",
      text: "You find a narrow path that leads around the forest. It's longer but seems safer. Along the way, you meet an old merchant.",
      choices: [
        { text: "Trade with the merchant", nextChapter: 8 },
        { text: "Ask for directions", nextChapter: 9 },
        { text: "Continue without stopping", nextChapter: 10 }
      ]
    }]
    // Add more chapters as needed...
  ])

  // Create a checkpoint (memento) of current state
  public createCheckpoint(title?: string): StoryCheckpoint {
    const checkpointTitle = title || `Chapter ${this.chapter}: ${this.getCurrentChapter()?.title || 'Unknown'}`
    return new ConcreteStoryCheckpoint(
      this.chapter,
      this.playerInventory,
      this.choicesMade,
      this.playerName,
      checkpointTitle
    )
  }

  // Restore state from checkpoint (only callable by ConcreteStoryCheckpoint)
  public restoreFromCheckpoint(
    chapter: number, 
    inventory: string[], 
    choices: number[], 
    playerName: string
  ): void {
    this.chapter = chapter
    this.playerInventory = [...inventory]
    this.choicesMade = [...choices]
    this.playerName = playerName
    this.notifyStateChanged()
  }

  // Make a choice and advance the story
  public makeChoice(choiceIndex: number): void {
    const currentChapter = this.getCurrentChapter()
    if (!currentChapter || choiceIndex >= currentChapter.choices.length) {
      return
    }

    const choice = currentChapter.choices[choiceIndex]
    
    // Add item to inventory if specified
    if (choice.giveItem) {
      this.playerInventory.push(choice.giveItem)
    }

    // Record the choice
    this.choicesMade.push(choiceIndex)

    // Move to next chapter
    this.chapter = choice.nextChapter

    this.notifyStateChanged()
  }

  // Getters for current state (read-only access)
  public getCurrentChapter(): StoryChapter | undefined {
    return this.storyData.get(this.chapter)
  }

  public getPlayerInventory(): readonly string[] {
    return [...this.playerInventory]
  }

  public getChoicesMade(): readonly number[] {
    return [...this.choicesMade]
  }

  public getPlayerName(): string {
    return this.playerName
  }

  public setPlayerName(name: string): void {
    this.playerName = name
    this.notifyStateChanged()
  }

  public getCurrentChapterNumber(): number {
    return this.chapter
  }

  // Check if player has required item for a choice
  public hasItem(item: string): boolean {
    return this.playerInventory.includes(item)
  }

  // Reset to beginning
  public reset(): void {
    this.chapter = 1
    this.playerInventory = []
    this.choicesMade = []
    this.playerName = 'Adventurer'
    this.notifyStateChanged()
  }

  // Notify listeners of state changes (for UI updates)
  private notifyStateChanged(): void {
    // Dispatch custom event for UI to listen to
    window.dispatchEvent(new CustomEvent('storyStateChanged', {
      detail: {
        chapter: this.chapter,
        inventory: this.getPlayerInventory(),
        choicesMade: this.getChoicesMade(),
        playerName: this.playerName
      }
    }))
  }
}