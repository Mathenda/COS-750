// Simplified Memento Pattern Story Engine
// Greycore infiltration narrative with Laplace Protocol

// Memento interface
export interface StoryCheckpoint {
  readonly timestamp: number
  readonly title: string
  restore(engine: StoryEngine): void
}

// Concrete Memento
class ConcreteStoryCheckpoint implements StoryCheckpoint {
  public readonly timestamp: number
  public readonly title: string
  
  private readonly chapter: number
  private readonly inventory: string[]
  private readonly choices: number[]
  private readonly playerName: string
  private readonly flags: PlayerFlags

  constructor(chapter: number, inventory: string[], choices: number[], playerName: string, flags: PlayerFlags, title: string) {
    this.timestamp = Date.now()
    this.title = title
    this.chapter = chapter
    this.inventory = [...inventory]
    this.choices = [...choices]
    this.playerName = playerName
    this.flags = { ...flags }
  }

  public restore(engine: StoryEngine): void {
    // Notify that we're restoring to this checkpoint (for stack-like behavior)
    window.dispatchEvent(new CustomEvent('checkpointRestored', { 
      detail: { timestamp: this.timestamp } 
    }))
    engine.restoreFromCheckpoint(this.chapter, this.inventory, this.choices, this.playerName, this.flags)
  }
}

// Story chapter structure
export interface StoryChapter {
  id: number
  title: string
  text: string
  choices: Choice[]
  isEnding?: boolean
  isCheckpoint?: boolean
  timed?: {
    seconds: number
    defaultNext: number
    message?: string
  }
}

interface Choice {
  text: string
  next: number
  requires?: string // Item required
  gives?: string // Item given
  setFlag?: keyof PlayerFlags // Set a boolean flag
}

interface PlayerFlags {
  hasMartialArts: boolean
  hasStealth: boolean
  hasCyberdeck: boolean
  helpedNewHire: boolean
  guardSuspicious: boolean
  guardIncapacitated: boolean
  hasKeycard: boolean
  suspicionCount: number
}

export class StoryEngine {
  private chapter: number = 1
  private inventory: string[] = []
  private choices: number[] = []
  private playerName: string = 'AGENT_ZERO'
  private flags: PlayerFlags = {
    hasMartialArts: false,
    hasStealth: false,
    hasCyberdeck: false,
    helpedNewHire: false,
    guardSuspicious: false,
    guardIncapacitated: false,
    hasKeycard: false,
    suspicionCount: 0
  }
  private timedActive: boolean = false
  private timedTimer: number | null = null
  
  private readonly story: Map<number, StoryChapter> = new Map([
    // 1. Mission Briefing
    [1, {
      id: 1,
      title: "MISSION BRIEFING",
      text: "You are a spy hired to infiltrate Greycore, a hardware company with shady dealings. Your job: get the data.\n\nYou've been given access to the Laplace Protocol (LP), a state-of-the-art system that can predict and simulate outcomes. Its Caretaker lets you take snapshots and retry scenarios. With your mini 3D printer, you can recreate items from simulations.",
      choices: [
        { text: "Continue to equipment selection", next: 2 }
      ]
    }],

    // 2. Choose Items
    [2, {
      id: 2,
      title: "EQUIPMENT SELECTION",
      text: "Please choose 2 of the following items:",
      choices: [
        { text: "Martial Arts Drive + Stealth Drive", next: 3, gives: "MAD+SD", setFlag: "hasMartialArts" },
        { text: "Martial Arts Drive + Cyberdeck", next: 3, gives: "MAD+CD", setFlag: "hasMartialArts" },
        { text: "Stealth Drive + Cyberdeck", next: 3, gives: "SD+CD", setFlag: "hasStealth" }
      ]
    }],

    // 3. Enter Building
    [3, {
      id: 3,
      title: "ENTER BUILDING",
      text: "You enter Greycore. The lobby is bland and unassuming. You use your stolen employee ID to access the elevator without issue.",
      choices: [
        { text: "Go to 2nd floor offices", next: 4 }
      ]
    }],

    // 4. The New Hire (Checkpoint)
    [4, {
      id: 4,
      title: "THE NEW HIRE",
      text: "On the 2nd floor, you stand by the water cooler. A nervous new employee approaches, asking for help with his laptop.",
      choices: [
        { text: "Help him (fix it by turning it off and on)", next: 5, setFlag: "helpedNewHire" },
        { text: "Don't help - you're in a rush", next: 5 }
      ],
      isCheckpoint: true
    }],

    // 5. Go to Data Room
    [5, {
      id: 5,
      title: "DATA ROOM",
      text: "You enter the data room surrounded by servers and hard drives. After searching, you find the archives with company snapshots. One is undated - that's the one you need.\n\nYou download it, but the data is locked. Only the system at root level can restore and access it.",
      choices: [
        { text: "Continue", next: 6 }
      ]
    }],

    // 6. Guard walks in (Checkpoint, Timed)
    [6, {
      id: 6,
      title: "GUARD ENCOUNTER",
      text: "The doors open - it's a guard!",
      choices: [
        { text: "Hide behind server rack", next: 7 },
        { text: "Talk it out", next: 10 }
      ],
      isCheckpoint: true,
      timed: { seconds: 10, defaultNext: 10, message: "The guard is getting closer!" }
    }],

    // 7. Hide
    [7, {
      id: 7,
      title: "HIDDEN",
      text: "You shift behind a server rack. The guard inspects the room. You notice a keycard in his back pocket.",
      choices: [
        { text: "Pickpocket the keycard (Requires Stealth)", next: 8, requires: "SD", gives: "KEYCARD", setFlag: "hasKeycard" },
        { text: "Pickpocket without stealth", next: 9 },
        { text: "Don't risk it - wait for him to leave", next: 12 }
      ]
    }],

    // 8. Successful pickpocket
    [8, {
      id: 8,
      title: "KEYCARD ACQUIRED",
      text: "Quiet as a mouse, you smoothly pull the keycard from his pocket. He leaves none the wiser.\n\nKeycard obtained.",
      choices: [
        { text: "Proceed", next: 12 }
      ]
    }],

    // 9. Failed pickpocket
    [9, {
      id: 9,
      title: "CAUGHT",
      text: "You creep up but accidentally step heavily. The guard hears you!",
      choices: [
        { text: "Incapacitate him (Requires Martial Arts)", next: 11, requires: "MAD", gives: "KEYCARD", setFlag: "guardIncapacitated" },
        { text: "Fail - no martial arts training", next: 100 }
      ]
    }],

    // Talk it out path
    [10, {
      id: 10,
      title: "CONFRONTATION",
      text: "The guard asks sternly why you're here.",
      choices: [
        { text: "Say you're lost", next: 12, setFlag: "guardSuspicious" },
        { text: "Say a technician asked you to meet here", next: 12 }
      ]
    }],

    // Incapacitate guard
    [11, {
      id: 11,
      title: "GUARD DOWN",
      text: "Swift and precise - you sweep his feet and knock him unconscious. You take his keycard.\n\nKeycard obtained.",
      choices: [
        { text: "Continue", next: 12 }
      ]
    }],

    // The Way Forward (Checkpoint) - dynamically handled in getCurrentChapter
    [12, {
      id: 12,
      title: "THE WAY FORWARD",
      text: "You need system access to restore that data. The CTO's office is your best bet.",
      choices: [
        { text: "Go to CTO's office", next: 20 }
      ],
      isCheckpoint: true
    }],

    // === CTO PATH ===
    [20, {
      id: 20,
      title: "CTO's OFFICE",
      text: "You find an unlocked developer laptop. The CTO's raspy voice echoes from his office. You need to get him out.",
      choices: [
        { text: "Send urgent email to lure him to boardroom", next: 21 },
        { text: "Delete the CI/CD pipeline to create chaos", next: 22 }
      ],
      isCheckpoint: true
    }],

    [21, {
      id: 21,
      title: "EMAIL SENT",
      text: "The CTO cuts his call short and heads to the boardroom.",
      choices: [
        { text: "Enter his office", next: 23 }
      ]
    }],

    [22, {
      id: 22,
      title: "PIPELINE DELETED",
      text: "The CTO goes silent, then slams his door open looking for answers.",
      choices: [
        { text: "Enter his office while he's distracted", next: 24 }
      ]
    }],

    // Quick retrieval
    [23, {
      id: 23,
      title: "ADMIN ACCESS",
      text: "You run a script and retrieve the admin details. The Laplace Protocol notifies you: it can now hold 3 snapshots.\n\nYou exit unnoticed.",
      choices: [
        { text: "Go back to data room", next: 30 }
      ]
    }],

    // CTO returns
    [24, {
      id: 24,
      title: "CTO APPROACHING",
      text: "The admin details appear on screen, but you hear the CTO returning!",
      choices: [
        { text: "Keep scanning for blackmail material", next: 25 },
        { text: "Stop scanning", next: 26 }
      ],
      isCheckpoint: true
    }],

    [25, {
      id: 25,
      title: "BLACKMAIL FOUND",
      text: "You find dubious exchanges. When the CTO returns and demands answers, you calmly list his crimes and threaten exposure. He goes pale and lets you leave.",
      choices: [
        { text: "Go to data room", next: 30 }
      ]
    }],

    [26, {
      id: 26,
      title: "CTO CONFRONTATION",
      text: "The CTO bursts in, demanding to know what you're doing.",
      choices: [
        { text: "Incapacitate him (Martial Arts)", next: 27, requires: "MAD", setFlag: "guardIncapacitated" },
        { text: "Try to persuade him", next: 101 }
      ]
    }],

    [27, {
      id: 27,
      title: "CTO DOWN",
      text: "A swift chop to the neck - he's out cold.",
      choices: [
        { text: "Go to data room", next: 30 }
      ]
    }],

    // Data room success - dynamically handled in getCurrentChapter
    [30, {
      id: 30,
      title: "DATA RESTORED",
      text: "You enter the admin credentials. The screen goes green with a ding. Success! You download the data.",
      choices: [
        { text: "Leave the building", next: 50 }
      ]
    }],

    // === CYBERDECK PATH ===
    [40, {
      id: 40,
      title: "HACKING: NETWORK ACCESS",
      text: "Laplace Protocol upgrade: Snapshots now taken at every checkpoint!\n\nYou need network access. Use your stolen employee ID or forge credentials?",
      choices: [
        { text: "Use employee ID", next: 41 },
        { text: "Forge system credentials (+1 suspicion)", next: 41 }
      ],
      isCheckpoint: true
    }],

    [41, {
      id: 41,
      title: "HACKING: SYSTEM ACCESS",
      text: "Network access gained! You can brute-force or find active user sessions.",
      choices: [
        { text: "Search for active user sessions", next: 42 },
        { text: "Brute-force attack (+2 suspicion)", next: 45 }
      ],
      isCheckpoint: true
    }],

    [42, {
      id: 42,
      title: "USER SESSION FOUND",
      text: "You find a user with the right credentials.",
      choices: [
        { text: "Shadow user session", next: 43 },
        { text: "Trigger re-authentication (+1 suspicion)", next: 44 }
      ],
      isCheckpoint: true
    }],

    [43, {
      id: 43,
      title: "CREDENTIALS CAPTURED",
      text: "After watching network traffic, you capture the credentials. System access granted!",
      choices: [
        { text: "Download data", next: 30 }
      ]
    }],

    [44, {
      id: 44,
      title: "FORCED RE-AUTH",
      text: "You force the user to log back in and record their credentials. System access granted!",
      choices: [
        { text: "Download data", next: 30 }
      ]
    }],

    [45, {
      id: 45,
      title: "BRUTE FORCE",
      text: "Bots flood the system. Failures wash over your screen. The system freezes... then green flashes. You're in!",
      choices: [
        { text: "Download data", next: 30 }
      ]
    }],

    // === QUIET EXIT ===
    [50, {
      id: 50,
      title: "QUIET EXIT",
      text: "You make your way to the exit calmly.",
      choices: [
        { text: "Leave", next: 102 } // Quiet ending
      ]
    }],

    // === ALARM PATH ===
    [60, {
      id: 60,
      title: "LOCKDOWN",
      text: "Alarms blare! The room turns red. The building is in lockdown - someone was found unconscious.",
      choices: [
        { text: "Play it cool and leave", next: 61 }
      ]
    }],

    [61, {
      id: 61,
      title: "FEIGN IGNORANCE",
      text: "You approach the exit. It's locked - only security guards can enter or exit.",
      choices: [
        { text: "Try to blend in", next: 70 }
      ],
      isCheckpoint: true
    }],

    // Suspicious guard appears
    [62, {
      id: 62,
      title: "GUARD RETURNS",
      text: "The suspicious guard from earlier spots you!",
      choices: [
        { text: "Incapacitate him (Martial Arts)", next: 63, requires: "MAD" },
        { text: "Run for it", next: 70 }
      ],
      isCheckpoint: true
    }],

    [63, {
      id: 63,
      title: "GUARD DOWN",
      text: "You take him down swiftly.",
      choices: [
        { text: "Search for keycard", next: 64 },
        { text: "Get out quick", next: 70 }
      ]
    }],

    [64, {
      id: 64,
      title: "KEYCARD FOUND",
      text: "You find his keycard and swipe it. The panel turns green.",
      choices: [
        { text: "Exit", next: 102 }
      ]
    }],

    // Plan B - Run to roof
    [70, {
      id: 70,
      title: "PLAN B",
      text: "Guards close in. You contact your employers and race for the fire escape - destination: roof.",
      choices: [
        { text: "Run!", next: 71 }
      ]
    }],

    [71, {
      id: 71,
      title: "GUARD BLOCKS STAIRS",
      text: "A guard stands between you and the staircase!",
      choices: [
        { text: "Dropkick (Martial Arts)", next: 72, requires: "MAD" },
        { text: "Dodge and run past", next: 72 }
      ],
      isCheckpoint: true,
      timed: { seconds: 7, defaultNext: 101 }
    }],

    [72, {
      id: 72,
      title: "UP THE STAIRS",
      text: "You hear guards chasing you up the stairs!",
      choices: [
        { text: "Keep running", next: 73 },
        { text: "Hide in a closet", next: 74 }
      ],
      isCheckpoint: true,
      timed: { seconds: 7, defaultNext: 73 }
    }],

    [73, {
      id: 73,
      title: "ROOFTOP DOOR",
      text: "You reach the roof door - it's locked!",
      choices: [
        { text: "Kick it down (Martial Arts)", next: 75, requires: "MAD" },
        { text: "Try to force it", next: 101 }
      ],
      isCheckpoint: true
    }],

    [74, {
      id: 74,
      title: "NEW HIRE HELPS",
      text: "The new hire you helped earlier covers for you! When the guards leave, he gives you an executive exit code.",
      choices: [
        { text: "Exit the building", next: 102 }
      ]
    }],

    [75, {
      id: 75,
      title: "GET IN THE CHOPPER",
      text: "You burst onto the roof as a black helicopter descends. A rope ladder drops. You grab on and ascend as guards watch helplessly below.",
      choices: [
        { text: "Escape!", next: 103 }
      ],
      isEnding: true
    }],

    // Endings
    [100, {
      id: 100,
      title: "MISSION FAILED: CAPTURED",
      text: "The guards restrain you and take you in for questioning. Mission failed.",
      choices: [],
      isEnding: true
    }],

    [101, {
      id: 101,
      title: "MISSION FAILED: CORNERED",
      text: "You're cornered with no way out. Guards restrain you. Mission failed.",
      choices: [],
      isEnding: true
    }],

    [102, {
      id: 102,
      title: "QUIET ENDING",
      text: "You make your way out of the building and deliver the data to your employers.\n\nCongratulations! You got the Quiet Ending!",
      choices: [],
      isEnding: true
    }],

    [103, {
      id: 103,
      title: "LOUD ENDING",
      text: "The helicopter carries you away to safety. You deliver the data to your employers.\n\nCongratulations! You got the Loud Ending!",
      choices: [],
      isEnding: true
    }]
  ])

  // Apply equipment choices
  private applyEquipment(itemCode: string): void {
    if (itemCode.includes('MAD')) {
      this.flags.hasMartialArts = true
      this.inventory.push('Martial Arts Drive')
    }
    if (itemCode.includes('SD')) {
      this.flags.hasStealth = true
      this.inventory.push('Stealth Drive')
    }
    if (itemCode.includes('CD')) {
      this.flags.hasCyberdeck = true
      this.inventory.push('Cyberdeck')
    }
  }

  public createCheckpoint(title?: string): StoryCheckpoint {
    const currentChapter = this.getCurrentChapter()
    const checkpointTitle = title || `${this.chapter}: ${currentChapter?.title || 'Unknown'}`
    return new ConcreteStoryCheckpoint(this.chapter, this.inventory, this.choices, this.playerName, this.flags, checkpointTitle)
  }

  public restoreFromCheckpoint(chapter: number, inventory: string[], choices: number[], playerName: string, flags: PlayerFlags): void {
    this.clearTimedDecision() // Clear any active timers when restoring
    this.chapter = chapter
    this.inventory = [...inventory]
    this.choices = [...choices]
    this.playerName = playerName
    this.flags = { ...flags }
    this.notifyStateChanged()
  }

  public makeChoice(choiceIndex: number): void {
    const currentChapter = this.getCurrentChapter()
    if (!currentChapter || choiceIndex >= currentChapter.choices.length) return

    const choice = currentChapter.choices[choiceIndex]

    // Check requirements
    if (choice.requires && !this.hasRequirement(choice.requires)) {
      console.log('Requirement not met:', choice.requires)
      return
    }

    // Give item
    if (choice.gives) {
      if (choice.gives.includes('+')) { // Two or more items given in chapter
        this.applyEquipment(choice.gives)
      } else {
        this.inventory.push(choice.gives)
      }
    }

    // Set flag
    if (choice.setFlag) {
      (this.flags as any)[choice.setFlag] = true
    }

    // Record choice
    this.choices.push(choiceIndex)

    // Move to next chapter
    this.chapter = choice.next

    this.notifyStateChanged()
  }

  private hasRequirement(req: string): boolean {
    if (req === 'MAD') return this.flags.hasMartialArts
    if (req === 'SD') return this.flags.hasStealth
    if (req === 'CD') return this.flags.hasCyberdeck
    return this.inventory.includes(req)
  }

  public getCurrentChapter(): StoryChapter | undefined {
    // Get dynamic chapter if applicable
    const dynamicChapter = this.getChapterWithDynamicChoices(this.chapter)
    if (dynamicChapter) {
      // Apply filtering for required items
      const filteredChoices = dynamicChapter.choices.filter(choice => {
        if (choice.requires && !this.hasRequirement(choice.requires)) {
          return false
        }
        return true
      })
      return { ...dynamicChapter, choices: filteredChoices }
    }
    
    return undefined
  }
  
  private getChapterWithDynamicChoices(id: number): StoryChapter | undefined {
    const baseChapter = this.story.get(id)
    if (!baseChapter) return undefined
    
    // For chapter 12 - add cyberdeck option if available
    if (id === 12 && this.flags.hasCyberdeck) {
      return {
        ...baseChapter,
        text: "You need system access to restore that data. The CTO's office is your best bet.\n\nWith your Cyberdeck, you might be able to hack into the system directly.",
        choices: [
          { text: "Go to CTO's office", next: 20 },
          { text: "Hack the system (Cyberdeck path)", next: 40 }
        ]
      }
    }
    
    // For chapter 30 - decide exit path based on suspicion
    if (id === 30) {
      const exitPath = (this.flags.guardIncapacitated || this.flags.suspicionCount >= 2) ? 60 : 50
      return {
        ...baseChapter,
        choices: [{ text: "Leave the building", next: exitPath }]
      }
    }
    
    // For chapter 61 - conditional choices based on items/help
    if (id === 61) {
      const dynamicChoices: Choice[] = []
      if (this.flags.hasKeycard) {
        dynamicChoices.push({ text: "Use guard's keycard", next: 102 })
      }
      if (this.flags.helpedNewHire) {
        dynamicChoices.push({ text: "The new hire helps you", next: 102 })
      }
      const blendTarget = (this.flags.guardSuspicious && !this.flags.guardIncapacitated) ? 62 : 70
      dynamicChoices.push({ text: "Try to blend in", next: blendTarget })
      
      return { ...baseChapter, choices: dynamicChoices }
    }
    
    // For chapter 72 - closet choice depends on new hire
    if (id === 72) {
      const hideTarget = this.flags.helpedNewHire ? 74 : 101
      return {
        ...baseChapter,
        choices: [
          { text: "Keep running", next: 73 },
          { text: "Hide in a closet", next: hideTarget }
        ]
      }
    }
    
    // For chapter 73 - keycard option if available
    if (id === 73) {
      const dynamicChoices: Choice[] = [
        { text: "Kick it down (Martial Arts)", next: 75, requires: "MAD" }
      ]
      if (this.flags.hasKeycard) {
        dynamicChoices.push({ text: "Use keycard", next: 75 })
      }
      dynamicChoices.push({ text: "Try to force it", next: 101 })
      
      return { ...baseChapter, choices: dynamicChoices }
    }
    
    return baseChapter
  }

  public getPlayerInventory(): readonly string[] {
    return [...this.inventory]
  }

  public getChoicesMade(): readonly number[] {
    return [...this.choices]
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

  public reset(): void {
    this.clearTimedDecision()
    this.chapter = 1
    this.inventory = []
    this.choices = []
    this.playerName = 'AGENT_ZERO'
    this.flags = {
      hasMartialArts: false,
      hasStealth: false,
      hasCyberdeck: false,
      helpedNewHire: false,
      guardSuspicious: false,
      guardIncapacitated: false,
      hasKeycard: false,
      suspicionCount: 0
    }
    // Notify that story was reset so Caretaker can clear future mementos
    window.dispatchEvent(new CustomEvent('storyReset'))
    this.notifyStateChanged()
  }

  // Timed decisions
  public startTimedDecision(timeLimit: number, defaultNext: number): void {
    console.log(`[TIMED DECISION] Starting timer: ${timeLimit}s, will go to chapter ${defaultNext} if no choice made`)
    this.timedActive = true
    if (this.timedTimer) clearTimeout(this.timedTimer)
    this.timedTimer = window.setTimeout(() => {
      console.log(`[TIMED DECISION] Timer finished, timedActive=${this.timedActive}`)
      if (this.timedActive) this.executeDefault(defaultNext)
    }, timeLimit * 1000)
    window.dispatchEvent(new CustomEvent('timedDecisionStarted', { detail: { timeLimit, defaultNext } }))
  }

  public makeTimedChoice(choiceIndex: number): void {
    this.clearTimedDecision()
    this.makeChoice(choiceIndex)
  }

  private executeDefault(nextChapter: number): void {
    console.log(`[TIMED DECISION] Time expired! Moving to chapter ${nextChapter}`)
    this.clearTimedDecision()
    this.choices.push(-1) // Timeout marker
    this.chapter = nextChapter
    this.notifyStateChanged()
  }

  public clearTimedDecision(): void {
    this.timedActive = false
    if (this.timedTimer) {
      clearTimeout(this.timedTimer)
      this.timedTimer = null
    }
    window.dispatchEvent(new CustomEvent('timedDecisionEnded'))
  }

  public isTimedDecisionActive(): boolean {
    return this.timedActive
  }

  private notifyStateChanged(): void {
    window.dispatchEvent(new CustomEvent('storyStateChanged', {
      detail: {
        chapter: this.chapter,
        inventory: this.getPlayerInventory(),
        choicesMade: this.getChoicesMade(),
        playerName: this.playerName,
        flags: this.flags
      }
    }))
  }
}
