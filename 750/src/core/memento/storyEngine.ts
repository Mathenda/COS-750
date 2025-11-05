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
  private readonly playerStats: PlayerStats

  constructor(
    chapter: number, 
    playerInventory: string[], 
    choicesMade: number[], 
    playerName: string,
    playerStats: PlayerStats,
    title: string
  ) {
    this.timestamp = Date.now()
    this.title = title
    this.chapter = chapter
    this.playerInventory = [...playerInventory] // Deep copy
    this.choicesMade = [...choicesMade] // Deep copy
    this.playerName = playerName
    this.playerStats = { ...playerStats } // Deep copy
  }

  // Only StoryEngine can call this method to restore state
  public restore(engine: StoryEngine): void {
    engine.restoreFromCheckpoint(
      this.chapter,
      this.playerInventory,
      this.choicesMade,
      this.playerName,
      this.playerStats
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
    statEffects?: Partial<PlayerStats>
  }>
  isEnding?: boolean
  timedDecision?: {
    timeLimit: number // in seconds
    defaultOutcome: {
      text: string
      nextChapter: number
      giveItem?: string
      statEffects?: Partial<PlayerStats>
    }
    urgencyMessage?: string
  }
}

// Player stats interface
export interface PlayerStats {
  stealth: number
  trust: number
  timeRemaining: number
}

// Originator - manages its state and creates mementos
export class StoryEngine {
  private chapter: number = 1
  private playerInventory: string[] = []
  private choicesMade: number[] = []
  private playerName: string = 'AGENT_ZERO'
  private playerStats: PlayerStats = {
    stealth: 100,
    trust: 50,
    timeRemaining: 480 // minutes (8 hours)
  }
  private timedDecisionActive: boolean = false
  private timedDecisionTimer: number | null = null
  
  // Corporate infiltration story based on canvas draft
  private readonly storyData: Map<number, StoryChapter> = new Map([
    // Mission Briefing
    [1, {
      id: 1,
      title: "MISSION BRIEFING",
      text: "You're a corporate spy tasked with infiltrating NexTech Industries to retrieve classified data from their archives. Intelligence suggests the data was recently 'deleted' but may still exist in backup systems. Your cover: a new employee starting today. The building has multiple security layers, and you'll need to be smart about your approach.",
      choices: [
        { text: "Enter building and talk to the receptionist", nextChapter: 2 }
      ]
    }],
    
    // Enter building
    [2, {
      id: 2,
      title: "BUILDING ENTRANCE",
      text: "You approach the gleaming corporate headquarters. The receptionist greets you with a professional smile. Security cameras track your movement, and you notice several guards positioned strategically around the lobby.",
      choices: [
        { text: "Stall for time while your friend hacks the scanners", nextChapter: 3 }
      ]
    }],
    
    // Stall for time
    [3, {
      id: 3,
      title: "SCANNER HACK IN PROGRESS",
      text: "You engage the receptionist in conversation about the company while your remote partner works on disabling the security scanners. After a few tense minutes, you get the all-clear signal through your earpiece.",
      choices: [
        { text: "Continue to encounter the new hire", nextChapter: 4 }
      ]
    }],
    
    // New hire encounter
    [4, {
      id: 4,
      title: "UNEXPECTED ENCOUNTER",
      text: "As you navigate through the office, a nervous-looking new hire approaches you. 'Hey, you're new too, right? I'm completely lost here!' he says with an awkward laugh. This could be an opportunity or a complication.",
      choices: [
        { text: "Be friendly", nextChapter: 5, giveItem: "ALLY_TRUST", statEffects: { trust: 20 } },
        { text: "Be dismissive", nextChapter: 42, statEffects: { trust: -10, stealth: 10 } }
      ]
    }],
    
    // Go to data room
    [5, {
      id: 5,
      title: "NAVIGATING TO DATA ROOM",
      text: "You make your way to the secure data room. The corridors are sterile and monitored. You notice employee badge scanners at every checkpoint, and the hum of servers grows louder as you approach your target.",
      choices: [
        { text: "Perform a hacking sequence to get into the archives", nextChapter: 6 }
      ]
    }],
    
    // Hacking sequence
    [6, {
      id: 6,
      title: "ARCHIVE ACCESS ATTEMPT",
      text: "You connect your specialized device to a terminal and begin the intrusion sequence. Lines of code scroll across your screen as you navigate through multiple security layers. The system's defenses are formidable, but your training pays off.",
      choices: [
        { text: "Continue the hack", nextChapter: 7 }
      ]
    }],
    
    // Guard encounter (timed choice)
    [7, {
      id: 7,
      title: "SECURITY BREACH",
      text: "ALERT: A security guard has entered the room! You have seconds to react. Your hacking device is still connected, and disconnecting now would trigger additional alarms. The guard hasn't spotted you yet, but that's about to change.",
      choices: [
        { text: "Hide (You see he has a keycard)", nextChapter: 8 },
        { text: "Talk it out", nextChapter: 9 }
      ],
      timedDecision: {
        timeLimit: 20,
        defaultOutcome: {
          text: "Frozen by indecision, you fail to react in time. The guard spots you immediately and becomes suspicious.",
          nextChapter: 36, // New chapter for timeout consequence
          statEffects: { stealth: -30, trust: -15 }
        },
        urgencyMessage: "The guard is getting closer! Decide quickly!"
      }
    }],
    
    // Hide option
    [8, {
      id: 8,
      title: "CONCEALED OBSERVATION",
      text: "You quickly duck behind a server rack. The guard performs a routine patrol, and you notice a high-level access keycard clipped to his belt. This could be exactly what you need for deeper access, but obtaining it carries significant risk.",
      choices: [
        { text: "Pickpocket Keycard", nextChapter: 10, giveItem: "SECURITY_KEYCARD", statEffects: { stealth: -20 } },
        { text: "Don't risk it", nextChapter: 11, statEffects: { stealth: 10 } }
      ],
      timedDecision: {
        timeLimit: 15,
        defaultOutcome: {
          text: "While you hesitated, the guard finished his patrol and left. The opportunity to get the keycard is lost.",
          nextChapter: 37, // Timeout consequence chapter
          statEffects: { stealth: -15 }
        },
        urgencyMessage: "The guard is moving away! This is your only chance to take the keycard!"
      }
    }],
    
    // Talk it out
    [9, {
      id: 9,
      title: "CONFRONTATION",
      text: "The guard notices you immediately. 'Hey! What are you doing in here?' His hand moves toward his radio. You need to think fast and come up with a convincing story.",
      choices: [
        { text: "\"I'm Lost\" ", nextChapter: 43, statEffects: { stealth: -15, trust: 5 } },
        { text: "\"I was told to meet with one of the technicians here\"", nextChapter: 11, statEffects: { stealth: -10, trust: 10 } }
      ]
    }],
    
    // After keycard theft or avoiding risk
    [10, {
      id: 10,
      title: "KEYCARD ACQUIRED",
      text: "You successfully obtain the keycard without detection. This high-level access badge will open doors that were previously inaccessible. The guard completes his patrol and leaves, unaware of what just transpired.",
      choices: [
        { text: "Proceed to the executive wing (with keycard)", nextChapter: 12 }
      ]
    }],
    
    // Continue to offices
    [11, {
      id: 11,
      title: "MOVING TO EXECUTIVE AREA",
      text: "You make your way to the executive office area. The security here is even tighter, with biometric scanners and smart glass that can turn opaque at the touch of a button. You identify the CTO's office - your primary target.",
      choices: [
        { text: "Proceed to the executive wing (no keycard)", nextChapter: 12 }
      ]
    }],
    
    // Get him out of office
    [12, {
      id: 12,
      title: "EXECUTIVE OFFICES",
      text: "The CTO's office is occupied. Through the smart glass, you can see him working intently at his computer. You need to find a way to get him out of his office so you can access his system without confrontation.",
      choices: [
        { text: "Get him out of his office", nextChapter: 13 }
      ]
    }],
    
    // Unlocked computer
    [13, {
      id: 13,
      title: "OPPORTUNITY PRESENTS ITSELF",
      text: "You discover an unlocked computer in an adjacent office. The workstation appears to belong to a senior developer with elevated privileges. This could be your gateway to the CTO's systems, or you could use it to create a diversion.",
      choices: [
        { text: "Spoof an urgent security email to lure the CTO out", nextChapter: 14 },
        { text: "Sabotage a CI/CD pipeline to create a diversion (risky)", nextChapter: 15 }
      ]
    }],
    
    // Email distraction
    [14, {
      id: 14,
      title: "EMAIL DIVERSION SENT",
      text: "You craft an urgent email about a critical security breach in the development environment, spoofing it from the security team. Within minutes, you see the CTO hurriedly leaving his office to investigate.",
      choices: [
        { text: "Enter his office when he leaves", nextChapter: 16, statEffects: { timeRemaining: -30 } }
      ]
    }],
    
    // Pipeline sabotage
    [15, {
      id: 15,
      title: "DEVELOPMENT CHAOS",
      text: "You delete critical deployment pipelines, causing immediate alerts to flood the development team's monitoring systems. The CTO rushes out to handle the crisis, leaving his office unattended.",
      choices: [
        { text: "Enter his office when he leaves", nextChapter: 16, statEffects: { stealth: -25, timeRemaining: -45 } }
      ]
    }],
    
    // Enter CTO office
    [16, {
      id: 16,
      title: "CTO'S OFFICE INFILTRATED",
      text: "You slip into the CTO's office while he's dealing with the crisis you created. His computer is unlocked and logged into multiple high-security systems. This is your chance to access the archived data you came for.",
      choices: [
        { text: "Use a script to sift through his computer admin passwords", nextChapter: 17 }
      ]
    }],
    
    // Password script
    [17, {
      id: 17,
      title: "CREDENTIAL HARVESTING",
      text: "Your script begins extracting stored credentials and admin passwords from the CTO's system. The data you're after is within reach, but the process is taking longer than expected. Each second increases the risk of discovery.",
      choices: [
        { text: "Footsteps in the hall — the CTO may return soon", nextChapter: 18 },
        { text: "Extraction looks complete — secure what you have and go", nextChapter: 20 }
      ]
    }],
    
    // He's coming back quickly
    [18, {
      id: 18,
      title: "IMMINENT RETURN",
      text: "Footsteps echo in the hallway - the CTO is returning sooner than expected! Your script is still running, extracting crucial administrative credentials. You have a split second to decide your next move.",
      choices: [
        { text: "Push the extraction further (risk more but gain more)", nextChapter: 19 },
        { text: "Abort and disconnect (play it safe)", nextChapter: 21 }
      ],
      timedDecision: {
        timeLimit: 15,
        defaultOutcome: {
          text: "Paralyzed by indecision, you fail to react in time. The CTO returns to find clear evidence of intrusion.",
          nextChapter: 38, // Timeout consequence chapter
          statEffects: { stealth: -40 }
        },
        urgencyMessage: "The footsteps are getting louder! Act now!"
      }
    }],
    
    // Keep scanning
    [19, {
      id: 19,
      title: "RISKY EXTRACTION",
      text: "You decide to push your luck and continue the extraction. The script uncovers additional high-value credentials just as the door handle turns. You've got what you need, but now you're trapped.",
      choices: [
        { text: "He comes back", nextChapter: 22, giveItem: "ADMIN_CREDENTIALS", statEffects: { stealth: -30 } }
      ]
    }],
    
    // Successful extraction
    [20, {
      id: 20,
      title: "MISSION CRITICAL DATA ACQUIRED",
      text: "Your script completes successfully, extracting comprehensive administrative credentials and access codes. You now have everything needed to access the archived data that was supposedly 'deleted' from the company's systems.",
      choices: [
        { text: "Go back to the data room", nextChapter: 24, giveItem: "ADMIN_CREDENTIALS" }
      ]
    }],
    
    // Stopped extraction
    [21, {
      id: 21,
      title: "CAUTIOUS RETREAT",
      text: "You abort the extraction and quickly disconnect your equipment. You managed to gather some credentials, but not the complete set you were hoping for. The CTO returns to find everything seemingly normal.",
      choices: [
        { text: "Go back to the data room", nextChapter: 24, giveItem: "PARTIAL_CREDENTIALS" }
      ]
    }],
    
    // Confrontation
    [22, {
      id: 22,
      title: "CAUGHT IN THE ACT",
      text: "The CTO enters his office to find you at his computer. 'What the hell are you doing?' he demands, reaching for his phone. You have the credentials you need, but now you're in immediate danger of exposure.",
      choices: [
        { text: "Neutralize him physically", nextChapter: 44, statEffects: { stealth: -50, timeRemaining: -60 } },
        { text: "Leverage the credentials to blackmail him (if you have admin access)", nextChapter: 23, requiredItem: "ADMIN_CREDENTIALS", statEffects: { trust: 30, stealth: -20 } }
      ],
      timedDecision: {
        timeLimit: 20,
        defaultOutcome: {
          text: "Paralyzed by shock, you freeze as the CTO immediately calls security. The alarm is raised.",
          nextChapter: 39, // Timeout consequence chapter
          statEffects: { stealth: -60 }
        },
        urgencyMessage: "He's reaching for his phone! Act fast before he calls security!"
      }
    }],
    
    // Deal with CTO
    [23, {
      id: 23,
      title: "SITUATION CONTAINED",
      text: "You manage to neutralize the immediate threat posed by the CTO's discovery. Whether through force or leverage, you've bought yourself time to complete the mission, though the situation has become significantly more complicated.",
      choices: [
        { text: "Go back to the data room", nextChapter: 24 }
      ]
    }],
    
    // Return to data room
    [24, {
      id: 24,
      title: "FINAL DATA EXTRACTION",
      text: "Back in the data room, you use the credentials you've obtained to access the archived backup systems. The 'deleted' data is here, just as intelligence suggested. Your fingers fly across the keyboard as you initiate the download.",
      choices: [
        { text: "You successfully restore and download the snapshot of the records", nextChapter: 25 }
      ]
    }],
    
    // Mission success
    [25, {
      id: 25,
      title: "DATA RETRIEVAL COMPLETE",
      text: "The download completes successfully. Terabytes of supposedly deleted corporate secrets are now in your possession. Evidence of cover-ups, illegal activities, and corporate espionage fill your encrypted drives. Mission accomplished.",
      choices: [
        { text: "Prepare for extraction", nextChapter: 26 }
      ]
    }],
    
    // Alarms
    [26, {
      id: 26,
      title: "SECURITY BREACH DETECTED",
      text: "Suddenly, red emergency lights begin flashing throughout the building. 'SECURITY BREACH DETECTED. LOCKDOWN INITIATED.' The automated voice echoes through the corridors. Your presence has finally been discovered.",
      choices: [
        { text: "Keep your cover and try to leave the premises", nextChapter: 27 },
        { text: "Scuffle with approaching security", nextChapter: 28 }
      ],
      timedDecision: {
        timeLimit: 15,
        defaultOutcome: {
          text: "Overwhelmed by the chaos, you hesitate too long. Security forces surround the area, making escape much harder.",
          nextChapter: 40, // Timeout consequence chapter
          statEffects: { stealth: -30 }
        },
        urgencyMessage: "Security forces are mobilizing! Choose your escape strategy now!"
      }
    }],
    
    // Try to leave quietly
    [27, {
      id: 27,
      title: "STEALTH EXTRACTION",
      text: "You attempt to blend in with the confused employees and make your way to the exits. Security is checking everyone, but your cover identity might still hold up if you play it right.",
      choices: [
        { text: "Take special access routes (if you have higher-level clearance)", nextChapter: 41 },
        { text: "Use the guard keycard from earlier", nextChapter: 29, requiredItem: "SECURITY_KEYCARD" },
        { text: "Get help from new hire if you were friendly", nextChapter: 30, requiredItem: "ALLY_TRUST" }
      ]
    }],

    // Alternative maintenance/svc corridor route that uses special access
    [41, {
      id: 41,
      title: "MAINTENANCE CORRIDOR",
      text: "Using your special access, you slip into a dim maintenance corridor away from the main lockdown. The route is narrow and smells of ozone, but it bypasses the main security checkpoints and brings you closer to an emergency exit used for service crews.",
      choices: [
        { text: "Move quietly through the corridor to the service exits", nextChapter: 29, statEffects: { stealth: 10, timeRemaining: -10 } }
      ]
    }],
    
    // Fight security
    [28, {
      id: 28,
      title: "HOSTILE EXTRACTION",
      text: "Security guards storm toward your location. You're forced into direct confrontation. The stealth phase of your mission is over - now it's about survival and getting out with the data intact.",
      choices: [
        { text: "Loot him (you get the keycard)", nextChapter: 31, giveItem: "SECURITY_KEYCARD" },
        { text: "I should get out of here", nextChapter: 32 }
      ]
    }],
    
    // Quiet escape
    [29, {
      id: 29,
      title: "QUIET ESCAPE ROUTE",
      text: "Your preparation and relationship-building during the mission pays off. You manage to slip past security using either the stolen keycard, help from your ally, or special access. The data is secure, and your identity remains compromised but not captured.",
      choices: [
        { text: "Reach extraction point", nextChapter: 33 }
      ],
      isEnding: true
    }],
    
    // New hire helps
    [30, {
      id: 30,
      title: "UNEXPECTED ALLY",
      text: "The new hire you befriended earlier recognizes you in the chaos. 'This way!' he whispers, revealing that he's actually the CEO's son and has access to executive escape routes. Sometimes being friendly pays unexpected dividends.",
      choices: [
        { text: "Follow him to safety", nextChapter: 33 }
      ],
      isEnding: true
    }],
    
    // Combat victory
    [31, {
      id: 31,
      title: "SECURITY DEFEATED",
      text: "You overpower the security team but not without consequence. Alarms are blaring, more guards are coming, and your window for escape is rapidly closing. You grab additional equipment from the defeated guards.",
      choices: [
        { text: "Make a run for it", nextChapter: 32 }
      ]
    }],
    
    // Loud escape
    [32, {
      id: 32,
      title: "FIGHTING RETREAT",
      text: "You battle your way through the building as security forces mobilize. The mission data is secure in your encrypted drives, but you'll need to reach the extraction point under heavy pursuit.",
      choices: [
        { text: "Head to the rooftop", nextChapter: 34 }
      ]
    }],
    
    // Quiet ending
    [33, {
      id: 33,
      title: "QUIET ESCAPE ENDING",
      text: "MISSION SUCCESSFUL: You've successfully infiltrated NexTech Industries, retrieved the classified data, and escaped without your true identity being discovered. The information you've obtained will expose corporate corruption at the highest levels. Your stealth and preparation allowed for a clean extraction.",
      choices: [
        { text: "Mission Complete", nextChapter: 1 }
      ],
      isEnding: true
    }],
    
    // Rooftop escape
    [34, {
      id: 34,
      title: "ROOFTOP EXTRACTION",
      text: "You burst through the rooftop access door as security forces flood the stairwell behind you. In the distance, you hear the distinctive sound of rotors cutting through the air. Your extraction helicopter is approaching fast.",
      choices: [
        { text: "Get in the chopper", nextChapter: 35 }
      ]
    }],
    
    // Loud ending
    [35, {
      id: 35,
      title: "LOUD ESCAPE ENDING",
      text: "MISSION SUCCESSFUL: You've retrieved the classified data and escaped via helicopter extraction under heavy fire. While your identity is now blown and NexTech knows they've been infiltrated, you have the evidence needed to expose their crimes. Sometimes the direct approach is the only option.",
      choices: [
        { text: "Mission Complete", nextChapter: 1 }
      ],
      isEnding: true
    }],

    // Timeout consequence chapters
    [36, {
      id: 36,
      title: "CAUGHT OFF GUARD",
      text: "Your hesitation cost you dearly. The guard notices you immediately and becomes highly suspicious. Your cover is compromised, but not blown yet.",
      choices: [
        { text: "Try to bluff your way out", nextChapter: 9, statEffects: { stealth: -10 } },
        { text: "Attempt to distract him", nextChapter: 11, statEffects: { stealth: -5 } }
      ]
    }],

    [37, {
      id: 37,
      title: "MISSED OPPORTUNITY",
      text: "While you deliberated, the guard completed his patrol and moved on. The keycard opportunity is gone, and you notice he's more alert now. Your indecision has made the mission harder.",
      choices: [
        { text: "Continue to the offices without the keycard", nextChapter: 12, statEffects: { stealth: -15 } }
      ]
    }],

    [38, {
      id: 38,
      title: "EXTRACTION WINDOW CLOSED",
      text: "Your hesitation allowed the CTO to return and discover evidence of the intrusion. While he doesn't catch you directly, he raises the alarm. The extraction script was interrupted, leaving you with incomplete data.",
      choices: [
        { text: "Abort and try to leave", nextChapter: 24, giveItem: "INCOMPLETE_DATA", statEffects: { stealth: -40 } }
      ]
    }],

    [39, {
      id: 39,
      title: "PANIC RESPONSE",
      text: "Frozen by panic, you fail to react as the CTO enters. He immediately spots you and sounds the alarm. Security is already on their way, and your mission is severely compromised.",
      choices: [
        { text: "Fight your way out", nextChapter: 28, statEffects: { stealth: -60 } }
      ]
    }],

    [40, {
      id: 40,
      title: "INDECISION COSTS TIME",
      text: "Your failure to act quickly during the security breach allowed guards to surround the building. The lockdown is now complete, and all exits are monitored. Escape will be much more difficult.",
      choices: [
        { text: "Try the most dangerous route", nextChapter: 32, statEffects: { stealth: -30 } }
      ]
    }],

    // New chapter for being dismissive
    [42, {
      id: 42,
      title: "SOLITARY PATH",
      text: "You brush off the new hire, who looks dejected and shuffles away. You're here for a mission, not to make friends. The interaction, though brief, reinforces your sense of isolation but sharpens your focus. You proceed alone towards the data room.",
      choices: [
        { text: "Continue to the data room", nextChapter: 5 }
      ]
    }],

    // New chapter for suspicious guard
    [43, {
      id: 43,
      title: "UNEASY TRUCE",
      text: "You claim to be lost. The guard seems to buy it, but his eyes narrow. 'Alright, but this is a restricted area. Stick to the main corridors.' He lets you go, but you feel his gaze on your back as you walk away. You've avoided immediate trouble, but you've likely drawn unwanted attention.",
      choices: [
        { text: "Proceed to the executive area, but with caution", nextChapter: 11, statEffects: { stealth: -5 } }
      ]
    }],

    // New chapter for incapacitating the CTO
    [44, {
      id: 44,
      title: "DESPERATE MEASURES",
      text: "You physically incapacitate the CTO, leaving him unconscious on the floor. It was a messy, desperate move, and it has cost you precious time and energy. You must now proceed with the knowledge that you've crossed a significant line.",
      choices: [
        { text: "Go back to the data room, hoping no one finds him soon", nextChapter: 24 }
      ]
    }]
  ])

  // Create a checkpoint (memento) of current state
  public createCheckpoint(title?: string): StoryCheckpoint {
    const checkpointTitle = title || `Chapter ${this.chapter}: ${this.getCurrentChapter()?.title || 'Unknown'}`
    return new ConcreteStoryCheckpoint(
      this.chapter,
      this.playerInventory,
      this.choicesMade,
      this.playerName,
      this.playerStats,
      checkpointTitle
    )
  }

  // Restore state from checkpoint (only callable by ConcreteStoryCheckpoint)
  public restoreFromCheckpoint(
    chapter: number, 
    inventory: string[], 
    choices: number[], 
    playerName: string,
    playerStats: PlayerStats
  ): void {
    this.chapter = chapter
    this.playerInventory = [...inventory]
    this.choicesMade = [...choices]
    this.playerName = playerName
    this.playerStats = { ...playerStats }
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

    // Apply stat effects if specified
    if (choice.statEffects) {
      if (choice.statEffects.stealth !== undefined) {
        this.playerStats.stealth = Math.max(0, Math.min(100, this.playerStats.stealth + choice.statEffects.stealth))
      }
      if (choice.statEffects.trust !== undefined) {
        this.playerStats.trust = Math.max(0, Math.min(100, this.playerStats.trust + choice.statEffects.trust))
      }
      if (choice.statEffects.timeRemaining !== undefined) {
        this.playerStats.timeRemaining = Math.max(0, this.playerStats.timeRemaining + choice.statEffects.timeRemaining)
      }
    }

    // General time passage for each choice
    this.playerStats.timeRemaining = Math.max(0, this.playerStats.timeRemaining - 15) // 15 minutes per action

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

  // Get player stats
  public getPlayerStats(): PlayerStats {
    return { ...this.playerStats }
  }

  // Timed decision methods
  public startTimedDecision(timeLimit: number, defaultOutcome: any): void {
    this.timedDecisionActive = true
    
    // Clear any existing timer
    if (this.timedDecisionTimer) {
      clearTimeout(this.timedDecisionTimer)
    }
    
    // Start countdown
    this.timedDecisionTimer = window.setTimeout(() => {
      if (this.timedDecisionActive) {
        this.executeDefaultOutcome(defaultOutcome)
      }
    }, timeLimit * 1000)
    
    // Notify UI that timed decision started
    window.dispatchEvent(new CustomEvent('timedDecisionStarted', {
      detail: {
        timeLimit: timeLimit,
        defaultOutcome: defaultOutcome
      }
    }))
  }

  public makeTimedChoice(choiceIndex: number): void {
    this.clearTimedDecision()
    this.makeChoice(choiceIndex)
  }

  private executeDefaultOutcome(defaultOutcome: any): void {
    this.clearTimedDecision()
    
    // Apply default outcome effects
    if (defaultOutcome.giveItem) {
      this.playerInventory.push(defaultOutcome.giveItem)
    }

    if (defaultOutcome.statEffects) {
      if (defaultOutcome.statEffects.stealth !== undefined) {
        this.playerStats.stealth = Math.max(0, Math.min(100, this.playerStats.stealth + defaultOutcome.statEffects.stealth))
      }
      if (defaultOutcome.statEffects.trust !== undefined) {
        this.playerStats.trust = Math.max(0, Math.min(100, this.playerStats.trust + defaultOutcome.statEffects.trust))
      }
      if (defaultOutcome.statEffects.timeRemaining !== undefined) {
        this.playerStats.timeRemaining = Math.max(0, this.playerStats.timeRemaining + defaultOutcome.statEffects.timeRemaining)
      }
    }

    // General time passage for timeout
    this.playerStats.timeRemaining = Math.max(0, this.playerStats.timeRemaining - 30) // Penalty for inaction

    // Record that a timeout occurred (use -1 to indicate timeout)
    this.choicesMade.push(-1)

    // Move to next chapter
    this.chapter = defaultOutcome.nextChapter

    this.notifyStateChanged()
  }

  public clearTimedDecision(): void {
    this.timedDecisionActive = false
    if (this.timedDecisionTimer) {
      clearTimeout(this.timedDecisionTimer)
      this.timedDecisionTimer = null
    }
    
    // Notify UI that timed decision ended
    window.dispatchEvent(new CustomEvent('timedDecisionEnded'))
  }

  public isTimedDecisionActive(): boolean {
    return this.timedDecisionActive
  }

  // Reset to beginning
  public reset(): void {
    this.clearTimedDecision()
    this.chapter = 1
    this.playerInventory = []
    this.choicesMade = []
    this.playerName = 'AGENT_ZERO'
    this.playerStats = {
      stealth: 100,
      trust: 50,
      timeRemaining: 480
    }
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
        playerName: this.playerName,
        playerStats: this.getPlayerStats()
      }
    }))
  }
}