// Typing animation state
let typingInterval: number | null = null
let currentTypingText = ''
let currentTypingIndex = 0

export function renderStoryPage(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
  app.innerHTML = `
    <style>
      @keyframes glitch {
        0% { transform: translate(0); }
        20% { transform: translate(-2px, 2px); }
        40% { transform: translate(-2px, -2px); }
        60% { transform: translate(2px, 2px); }
        80% { transform: translate(2px, -2px); }
        100% { transform: translate(0); }
      }
      
      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
      }
      
      @keyframes urgentPulse {
        0%, 100% { 
          opacity: 1;
          box-shadow: 0 0 20px rgba(255, 0, 110, 0.5);
        }
        50% { 
          opacity: 0.7;
          box-shadow: 0 0 30px rgba(255, 0, 110, 0.8);
        }
      }
      
      @keyframes countdown {
        0% { width: 100%; background: linear-gradient(90deg, #00ff64, #ffdd00); }
        50% { background: linear-gradient(90deg, #ffdd00, #ff8800); }
        80% { background: linear-gradient(90deg, #ff8800, #ff006e); }
        100% { width: 0%; background: linear-gradient(90deg, #ff006e, #cc0058); }
      }
      
      .glitch-effect {
        animation: glitch 0.3s;
      }
      
      .pulse-effect {
        animation: pulse 2s infinite;
      }
      
      .urgent-pulse {
        animation: urgentPulse 1s infinite;
      }
      
      .typing-cursor::after {
        content: '█';
        animation: pulse 1s infinite;
      }
      
      .countdown-bar {
        animation: countdown linear;
      }
    </style>
    
    <div class="min-h-screen relative" style="position: relative; z-index: 2;">
      <!-- Navigation -->
      <nav class="cyber-corner" style="background: rgba(10, 14, 39, 0.95); backdrop-filter: blur(20px); border-bottom: 2px solid #00f5ff; box-shadow: 0 0 30px rgba(0, 245, 255, 0.4), 0 5px 20px rgba(0, 0, 0, 0.5);">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-20">
            <div class="flex items-center">
              <div style="position: relative;">
                <h1 class="text-2xl font-bold cyber-font neon-text-cyan" style="letter-spacing: 4px; font-family: 'Electrolize', sans-serif;">
                  <span style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff, 0 0 20px #00f5ff, 0 0 30px #00f5ff;">⬢</span> 
                  NEXTECH INFILTRATION 
                </h1>
                <div style="position: absolute; bottom: -5px; left: 0; width: 100%; height: 2px; background: linear-gradient(90deg, #00f5ff, #ff006e); opacity: 0.5;"></div>
              </div>
            </div>
            <div class="flex items-center space-x-6">
              <button 
                class="mono-font transition-all"
                style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
                onmouseover="this.style.textShadow='0 0 20px #00f5ff'"
                onmouseout="this.style.textShadow='0 0 10px #00f5ff'"
                onclick="window.app.router.navigate('/')"
              >
                &gt; HOME_
              </button>
              <button 
                class="mono-font transition-all relative"
                style="color: #b300ff; text-shadow: 0 0 10px #b300ff; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
                onclick="window.app.router.navigate('/story')"
              >
                <span style="position: relative; z-index: 1;">&gt; INFILTRATE_</span>
                <div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 2px; background: #b300ff; transform: scaleX(1); transition: transform 0.3s;"></div>
              </button>
              <button 
                class="mono-font transition-all"
                style="color: #ff006e; text-shadow: 0 0 10px #ff006e; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
                onmouseover="this.style.textShadow='0 0 20px #ff006e'"
                onmouseout="this.style.textShadow='0 0 10px #ff006e'"
                onclick="window.app.router.navigate('/assessment')"
              >
                &gt; ASSESSMENT_
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div class="max-w-7xl mx-auto px-4 py-8">
        <div class="grid lg:grid-cols-3 gap-8">
          <!-- Main Story Panel -->
          <div class="lg:col-span-2">
            <!-- Player Stats Panel -->
            <div class="rounded-lg p-6 mb-6 cyber-corner relative" style="background: linear-gradient(135deg, rgba(10, 14, 39, 0.9), rgba(26, 31, 58, 0.9)); border: 2px solid #ffdd00; box-shadow: 0 0 30px rgba(255, 221, 0, 0.3), inset 0 0 30px rgba(255, 221, 0, 0.05);">
              <!-- Decorative corner elements -->
              <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 3px solid #00f5ff; border-left: 3px solid #00f5ff;"></div>
              <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 3px solid #ff006e; border-right: 3px solid #ff006e;"></div>
              

              
              <div class="grid grid-cols-3 gap-6">
                <!-- Stealth Meter -->
                <div class="relative">
                  <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center gap-2">
                      <span style="color: #00f5ff; font-size: 18px; text-shadow: 0 0 10px #00f5ff;">◆</span>
                      <span class="text-xs mono-font font-bold" style="color: #00f5ff; letter-spacing: 1px;">STEALTH</span>
                    </div>
                    <span id="stealthValue" class="text-sm mono-font font-bold" style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff;">100%</span>
                  </div>
                  <div class="h-3 rounded-sm relative overflow-hidden" style="background: rgba(0, 245, 255, 0.1); border: 1px solid rgba(0, 245, 255, 0.3);">
                    <div id="stealthBar" class="h-full transition-all duration-500 relative" style="width: 100%; background: linear-gradient(90deg, #00f5ff, #00ccdd, #0099cc); box-shadow: 0 0 15px #00f5ff;">
                      <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent); animation: shimmer 2s infinite;"></div>
                    </div>
                  </div>
                </div>
                
                <!-- Trust Meter -->
                <div class="relative">
                  <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center gap-2">
                      <span style="color: #ff006e; font-size: 18px; text-shadow: 0 0 10px #ff006e;">◆</span>
                      <span class="text-xs mono-font font-bold" style="color: #ff006e; letter-spacing: 1px;">TRUST</span>
                    </div>
                    <span id="trustValue" class="text-sm mono-font font-bold" style="color: #ff006e; text-shadow: 0 0 10px #ff006e;">50%</span>
                  </div>
                  <div class="h-3 rounded-sm relative overflow-hidden" style="background: rgba(255, 0, 110, 0.1); border: 1px solid rgba(255, 0, 110, 0.3);">
                    <div id="trustBar" class="h-full transition-all duration-500 relative" style="width: 50%; background: linear-gradient(90deg, #ff006e, #dd0060, #cc0058); box-shadow: 0 0 15px #ff006e;">
                      <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);"></div>
                    </div>
                  </div>
                </div>
                
                <!-- Time Remaining -->
                <div class="relative">
                  <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center gap-2">
                      <span style="color: #ffdd00; font-size: 18px; text-shadow: 0 0 10px #ffdd00;">◆</span>
                      <span class="text-xs mono-font font-bold" style="color: #ffdd00; letter-spacing: 1px;">TIME</span>
                    </div>
                    <span id="timeValue" class="text-sm mono-font font-bold" style="color: #ffdd00; text-shadow: 0 0 10px #ffdd00;">8:00 hrs</span>
                  </div>
                  <div class="h-3 rounded-sm relative overflow-hidden" style="background: rgba(255, 221, 0, 0.1); border: 1px solid rgba(255, 221, 0, 0.3);">
                    <div id="timeBar" class="h-full transition-all duration-500 relative" style="width: 100%; background: linear-gradient(90deg, #ffdd00, #ddbb00, #cc9900); box-shadow: 0 0 15px #ffdd00;">
                      <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent); animation: shimmer 2s infinite;"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="rounded-lg p-6 mb-6 cyber-border" style="background: rgba(10, 14, 39, 0.8); border: 1px solid #00f5ff; box-shadow: 0 0 20px rgba(0, 245, 255, 0.2);">
              <!-- Player Info -->
              <div class="mb-6 p-4 rounded-lg" style="background: rgba(26, 31, 58, 0.6); border-left: 3px solid #ff006e; box-shadow: inset 0 0 20px rgba(255, 0, 110, 0.1);">
                <div class="flex items-center justify-between mb-4">
                  <div>
                    <label for="playerName" class="block text-sm font-medium mono-font mb-2" style="color: #00f5ff; text-shadow: 0 0 5px #00f5ff;">
                      &gt; SPY_CODENAME:
                    </label>
                    <input 
                      type="text" 
                      id="playerName" 
                      class="form-input"
                      placeholder="Enter codename..."
                      onchange="updatePlayerName(this.value)"
                      style="background: rgba(10, 14, 39, 0.9); color: #00f5ff; border: 1px solid #00f5ff; border-left: 3px solid #00f5ff; padding: 8px;"
                    >
                  </div>
                  <button 
                    class="cyber-font px-4 py-2 transition-all"
                    style="background: linear-gradient(135deg, #ff006e, #b300ff); color: white; border: 1px solid #ff006e; box-shadow: 0 0 15px rgba(255, 0, 110, 0.5); letter-spacing: 1px;"
                    onmouseover="this.style.boxShadow='0 0 25px rgba(255, 0, 110, 0.8)'"
                    onmouseout="this.style.boxShadow='0 0 15px rgba(255, 0, 110, 0.5)'"
                    onclick="resetStory()"
                  >
                    ABORT MISSION
                  </button>
                </div>
                <div id="playerInventory" class="text-sm mono-font" style="color: #00f5ff;">
                  <strong style="color: #ffdd00; text-shadow: 0 0 5px #ffdd00;">&gt; EQUIPMENT:</strong> <span style="color: #666;">NONE</span>
                </div>
              </div>

              <!-- Story Content -->
              <div id="storyContent" class="mb-6">
                <h2 id="chapterTitle" class="text-2xl font-bold mb-4 cyber-font neon-text-cyan">
                  INITIALIZING...
                </h2>
                <p id="chapterText" class="text-lg leading-relaxed mb-6 mono-font typing-cursor" style="color: #cccccc; min-height: 100px;">
                  Establishing secure connection...
                </p>
                
                <!-- Timed Decision UI -->
                <div id="timedDecisionContainer" class="mb-6 hidden" style="background: rgba(255, 0, 110, 0.1); border: 2px solid #ff006e; border-radius: 8px; padding: 16px; box-shadow: 0 0 20px rgba(255, 0, 110, 0.5);">
                  <div class="flex items-center justify-between mb-3">
                    <div class="text-sm font-bold cyber-font" style="color: #ff006e; text-shadow: 0 0 5px #ff006e; letter-spacing: 1px;">
                      ⚠ URGENT DECISION REQUIRED
                    </div>
                    <div id="timedDecisionTimeLeft" class="text-sm font-bold mono-font" style="color: #ffdd00; text-shadow: 0 0 5px #ffdd00;">
                      10s
                    </div>
                  </div>
                  <div id="timedDecisionMessage" class="text-sm mono-font mb-3" style="color: #00f5ff;">
                    Time is running out! Make your choice quickly!
                  </div>
                  <div class="h-2 rounded-full mb-2" style="background: rgba(255, 0, 110, 0.2);">
                    <div id="timedDecisionProgressBar" class="h-2 rounded-full transition-all duration-100" style="width: 100%; background: linear-gradient(90deg, #ff006e, #ffdd00); box-shadow: 0 0 10px #ff006e;"></div>
                  </div>
                  <div class="text-xs mono-font" style="color: #666;">
                    Failure to act in time will have consequences...
                  </div>
                </div>
                
                <div id="storyChoices" class="space-y-3">
                  <!-- Choices will be populated by JavaScript -->
                </div>
              </div>

              <!-- Pattern Demonstration -->
              <div class="mt-8 p-4 rounded-lg" style="background: rgba(0, 245, 255, 0.05); border: 1px solid #00f5ff; border-left: 4px solid #00f5ff; box-shadow: 0 0 15px rgba(0, 245, 255, 0.2);">
                <h3 class="text-lg font-semibold cyber-font mb-2" style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff;">
                  🔒 MEMENTO PROTOCOL // ACTIVE
                </h3>
                <p class="text-sm mono-font" style="color: #00f5ff; line-height: 1.6;">
                  Every decision creates a <strong style="color: #ff006e;">DATA_SNAPSHOT</strong> (Memento) capturing 
                  the current system state. The <strong style="color: #ff006e;">CARETAKER</strong> stores these snapshots 
                  without accessing their encrypted contents—perfect for creating <strong style="color: #ffdd00;">BACKDOOR_ACCESS</strong> to covered-up data states.
                </p>
              </div>
            </div>
          </div>

          <!-- Story History Panel -->
          <div class="lg:col-span-1">
            <div class="rounded-lg p-6 sticky top-8 cyber-border" style="background: rgba(10, 14, 39, 0.8); border: 1px solid #b300ff; box-shadow: 0 0 20px rgba(179, 0, 255, 0.2);">
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-xl font-bold cyber-font neon-text-pink" style="letter-spacing: 2px;">DATA ACCESS LOG</h3>
                <button 
                  class="cyber-font px-3 py-1 text-sm transition-all"
                  style="background: rgba(179, 0, 255, 0.3); color: #b300ff; border: 1px solid #b300ff; box-shadow: 0 0 10px rgba(179, 0, 255, 0.5); letter-spacing: 1px;"
                  onmouseover="this.style.boxShadow='0 0 20px rgba(179, 0, 255, 0.8)'"
                  onmouseout="this.style.boxShadow='0 0 10px rgba(179, 0, 255, 0.5)'"
                  onclick="saveCheckpoint()"
                >
                  SAVE_STATE
                </button>
              </div>
              
              <div class="mb-4 p-3 rounded-lg mono-font" style="background: rgba(26, 31, 58, 0.6); border-left: 3px solid #00f5ff;">
                <div class="text-sm mb-2" style="color: #00f5ff;">
                  <strong style="color: #ffdd00;">&gt; CURRENT_PHASE:</strong> <span id="currentChapter">1</span>
                </div>
                <div class="text-sm" style="color: #00f5ff;">
                  <strong style="color: #ffdd00;">&gt; DECISIONS_MADE:</strong> <span id="choiceCount">0</span>
                </div>
              </div>

              <div id="historyList" class="space-y-2 max-h-96 overflow-y-auto">
                <div class="text-center py-4 mono-font" style="color: #666;">
                  NO_SNAPSHOTS_FOUND
                  <br>
                  <span class="text-xs" style="color: #444;">Begin infiltration to create data states...</span>
                </div>
              </div>

              <div class="mt-6 p-3 rounded-lg" style="background: rgba(255, 221, 0, 0.05); border: 1px solid #ffdd00; border-left: 3px solid #ffdd00;">
                <h4 class="text-sm font-semibold cyber-font mb-1" style="color: #ffdd00; text-shadow: 0 0 5px #ffdd00;">⚠ ENCRYPTION_DEMO</h4>
                <p class="text-xs mono-font" style="color: #ffdd00; line-height: 1.5;">
                  The CARETAKER cannot decrypt snapshot contents (inventory, phase data)—only metadata like timestamps. True data encapsulation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `

  // Initialize story functionality
  initializeStory()
}

function initializeStory(): void {
  const { storyEngine, historyList } = window.app

  // Set up event listeners
  window.addEventListener('storyStateChanged', updateStoryDisplay)
  window.addEventListener('historyChanged', updateHistoryDisplay)
  window.addEventListener('timedDecisionStarted', handleTimedDecisionStart)
  window.addEventListener('timedDecisionEnded', handleTimedDecisionEnd)

  // Set up global functions for HTML onclick handlers
  ;(window as any).updatePlayerName = (name: string) => {
    storyEngine.setPlayerName(name || 'Adventurer')
  }

  ;(window as any).resetStory = () => {
    if (confirm('Are you sure you want to reset the story? This will clear all progress.')) {
      storyEngine.reset()
      historyList.clearHistory()
    }
  }

  ;(window as any).makeChoice = (choiceIndex: number) => {
    // If this is a timed decision, handle it specially
    if (storyEngine.isTimedDecisionActive()) {
      storyEngine.makeTimedChoice(choiceIndex)
      return
    }

    // Disable choices during animation
    const choicesEl = document.getElementById('storyChoices')
    if (choicesEl) {
      const buttons = choicesEl.querySelectorAll('button')
      buttons.forEach(btn => btn.setAttribute('disabled', 'true'))
    }

    // Add glitch effect
    const storyContent = document.getElementById('storyContent')
    if (storyContent) {
      storyContent.classList.add('glitch-effect')
      setTimeout(() => storyContent.classList.remove('glitch-effect'), 300)
    }

    // Create checkpoint before making choice
    const checkpoint = storyEngine.createCheckpoint()
    historyList.addCheckpoint(checkpoint)
    
    // Make the choice with delay for effect
    setTimeout(() => {
      storyEngine.makeChoice(choiceIndex)
    }, 300)
  }

  ;(window as any).saveCheckpoint = () => {
    const checkpoint = storyEngine.createCheckpoint('Manual Save')
    historyList.addCheckpoint(checkpoint)
    
    // Visual feedback
    const btn = event?.target as HTMLElement
    if (btn) {
      const originalText = btn.textContent
      btn.textContent = '✓ SAVED'
      btn.style.background = 'rgba(0, 255, 100, 0.3)'
      btn.style.color = '#00ff64'
      setTimeout(() => {
        btn.textContent = originalText || 'SAVE_STATE'
        btn.style.background = 'rgba(179, 0, 255, 0.3)'
        btn.style.color = '#b300ff'
      }, 1000)
    }
  }

  ;(window as any).restoreCheckpoint = (index: number) => {
    const checkpoint = historyList.getCheckpoint(index)
    if (checkpoint && confirm('Restore to this checkpoint? Current progress will be lost.')) {
      checkpoint.restore(storyEngine)
    }
  }

  // Initial display update
  updateStoryDisplay()
  updateHistoryDisplay()

  // Set player name from input
  const playerNameInput = document.getElementById('playerName') as HTMLInputElement
  if (playerNameInput) {
    playerNameInput.value = storyEngine.getPlayerName()
  }
}

// Timed decision variables
let timedDecisionInterval: number | null = null
let timedDecisionStartTime: number = 0
let timedDecisionDuration: number = 0

// Timed decision handlers
function handleTimedDecisionStart(event: any): void {
  const { timeLimit, defaultOutcome } = event.detail
  const container = document.getElementById('timedDecisionContainer')
  const progressBar = document.getElementById('timedDecisionProgressBar')
  const timeLeftEl = document.getElementById('timedDecisionTimeLeft')
  const messageEl = document.getElementById('timedDecisionMessage')
  
  if (!container || !progressBar || !timeLeftEl || !messageEl) return

  // Show the timed decision UI
  container.classList.remove('hidden')
  container.classList.add('urgent-pulse')
  
  // Set up timing variables
  timedDecisionStartTime = Date.now()
  timedDecisionDuration = timeLimit * 1000
  
  // Get the current chapter to show urgency message
  const { storyEngine } = window.app
  const currentChapter = storyEngine.getCurrentChapter()
  if (currentChapter?.timedDecision?.urgencyMessage) {
    messageEl.textContent = currentChapter.timedDecision.urgencyMessage
  }

  // Update the warning message to reflect timeout consequence
  const warningEl = container.querySelector('.text-xs.mono-font') as HTMLElement
  if (warningEl) {
    warningEl.textContent = `Timeout will result in: ${defaultOutcome.text.substring(0, 50)}...`
  }

  // Start the countdown animation
  progressBar.classList.add('countdown-bar')
  progressBar.style.animationDuration = `${timeLimit}s`
  
  // Update timer display every 100ms
  timedDecisionInterval = window.setInterval(() => {
    const elapsed = Date.now() - timedDecisionStartTime
    const remaining = Math.max(0, timedDecisionDuration - elapsed)
    const seconds = Math.ceil(remaining / 1000)
    
    if (timeLeftEl) {
      timeLeftEl.textContent = `${seconds}s`
    }
    
    if (remaining <= 0) {
      clearInterval(timedDecisionInterval!)
      timedDecisionInterval = null
    }
  }, 100)
}

function handleTimedDecisionEnd(): void {
  const container = document.getElementById('timedDecisionContainer')
  const progressBar = document.getElementById('timedDecisionProgressBar')
  
  if (container) {
    container.classList.add('hidden')
    container.classList.remove('urgent-pulse')
  }
  
  if (progressBar) {
    progressBar.classList.remove('countdown-bar')
    progressBar.style.width = '100%'
    progressBar.style.animationDuration = ''
  }
  
  if (timedDecisionInterval) {
    clearInterval(timedDecisionInterval)
    timedDecisionInterval = null
  }
}

// Typing animation function
function typewriterEffect(element: HTMLElement, text: string, speed: number = 30) {
  if (typingInterval) {
    clearInterval(typingInterval)
  }
  
  currentTypingText = text
  currentTypingIndex = 0
  element.textContent = ''
  element.classList.add('typing-cursor')
  
  typingInterval = window.setInterval(() => {
    if (currentTypingIndex < currentTypingText.length) {
      element.textContent += currentTypingText.charAt(currentTypingIndex)
      currentTypingIndex++
    } else {
      if (typingInterval) clearInterval(typingInterval)
      element.classList.remove('typing-cursor')
      
      // Enable choices after typing completes
      const choicesEl = document.getElementById('storyChoices')
      if (choicesEl) {
        const buttons = choicesEl.querySelectorAll('button')
        buttons.forEach(btn => btn.removeAttribute('disabled'))
      }
    }
  }, speed)
}

function updateStoryDisplay(): void {
  const { storyEngine } = window.app
  const currentChapter = storyEngine.getCurrentChapter()
  
  if (!currentChapter) {
    return
  }

  // Update chapter info
  const titleEl = document.getElementById('chapterTitle')
  const textEl = document.getElementById('chapterText') as HTMLElement
  const choicesEl = document.getElementById('storyChoices')
  const currentChapterEl = document.getElementById('currentChapter')
  const choiceCountEl = document.getElementById('choiceCount')
  const inventoryEl = document.getElementById('playerInventory')

  if (titleEl) titleEl.textContent = currentChapter.title
  
  // Use typing animation for story text
  if (textEl) {
    typewriterEffect(textEl, currentChapter.text, 20)
  }
  
  if (currentChapterEl) currentChapterEl.textContent = storyEngine.getCurrentChapterNumber().toString()
  if (choiceCountEl) choiceCountEl.textContent = storyEngine.getChoicesMade().length.toString()

  // Update stats
  updateStatsDisplay()

  // Update inventory
  if (inventoryEl) {
    const inventory = storyEngine.getPlayerInventory()
    const inventoryText = inventory.length > 0 
      ? inventory.map(item => `<span class="pulse-effect" style="color: #00f5ff; text-shadow: 0 0 5px #00f5ff;">${item}</span>`).join(', ')
      : '<span style="color: #666;">NONE</span>'
    inventoryEl.innerHTML = `<strong style="color: #ffdd00; text-shadow: 0 0 5px #ffdd00;">&gt; EQUIPMENT:</strong> ${inventoryText}`
  }

  // Update choices
  if (choicesEl) {
    // Check if this is an ending
    if (currentChapter.isEnding) {
      choicesEl.innerHTML = `
        <div class="p-6 rounded-lg text-center" style="background: rgba(255, 0, 110, 0.1); border: 2px solid #ff006e; box-shadow: 0 0 30px rgba(255, 0, 110, 0.5);">
          <h3 class="text-2xl font-bold cyber-font mb-4" style="color: #ff006e; text-shadow: 0 0 15px #ff006e;">
            MISSION COMPLETE
          </h3>
          <p class="mono-font mb-6" style="color: #00f5ff;">Use the Memento checkpoints to explore different paths...</p>
          <button 
            class="cyber-font px-6 py-3 transition-all"
            style="background: linear-gradient(135deg, #00f5ff, #b300ff); color: white; border: 1px solid #00f5ff; box-shadow: 0 0 20px rgba(0, 245, 255, 0.5); letter-spacing: 2px;"
            onmouseover="this.style.boxShadow='0 0 30px rgba(0, 245, 255, 0.8)'"
            onmouseout="this.style.boxShadow='0 0 20px rgba(0, 245, 255, 0.5)'"
            onclick="resetStory()"
          >
            START NEW MISSION
          </button>
        </div>
      `
      return
    }

    choicesEl.innerHTML = currentChapter.choices.map((choice: any, index: any) => {
      const isDisabled = choice.requiredItem && !storyEngine.hasItem(choice.requiredItem)
      const disabledClass = isDisabled ? 'opacity-50 cursor-not-allowed' : ''
      const disabledText = choice.requiredItem ? ` <span style="color: #ffdd00; text-shadow: 0 0 5px #ffdd00;">[REQUIRES: ${choice.requiredItem}]</span>` : ''
      
      return `
        <button 
          class="w-full text-left p-4 transition-all cyber-font ${disabledClass}"
          style="background: linear-gradient(135deg, rgba(0, 245, 255, 0.1), rgba(179, 0, 255, 0.1)); border: 1px solid #00f5ff; border-left: 3px solid #00f5ff; color: #00f5ff; box-shadow: 0 0 10px rgba(0, 245, 255, 0.3); letter-spacing: 1px;"
          onmouseover="if(!this.disabled) { this.style.background='linear-gradient(135deg, rgba(0, 245, 255, 0.2), rgba(179, 0, 255, 0.2))'; this.style.boxShadow='0 0 20px rgba(0, 245, 255, 0.5)'; this.style.transform='translateX(5px)'; }"
          onmouseout="if(!this.disabled) { this.style.background='linear-gradient(135deg, rgba(0, 245, 255, 0.1), rgba(179, 0, 255, 0.1))'; this.style.boxShadow='0 0 10px rgba(0, 245, 255, 0.3)'; this.style.transform='translateX(0)'; }"
          onclick="makeChoice(${index})"
          ${isDisabled ? 'disabled' : ''}
        >
          <span style="color: #ff006e; text-shadow: 0 0 5px #ff006e;">&gt;</span> ${choice.text}${disabledText}
        </button>
      `
    }).join('')
  }

  // Check for timed decisions
  if (currentChapter.timedDecision) {
    // Start timed decision after typing animation completes
    setTimeout(() => {
      storyEngine.startTimedDecision(
        currentChapter.timedDecision!.timeLimit,
        currentChapter.timedDecision!.defaultOutcome
      )
    }, 1000) // Give typing animation time to complete
  }
}

function updateStatsDisplay(): void {
  const { storyEngine } = window.app
  const stats = storyEngine.getPlayerStats()
  
  // Update stealth
  const stealthBar = document.getElementById('stealthBar')
  const stealthValue = document.getElementById('stealthValue')
  if (stealthBar && stealthValue) {
    stealthBar.style.width = `${stats.stealth}%`
    stealthValue.textContent = `${stats.stealth}%`
    
    // Change color based on stealth level
    if (stats.stealth < 30) {
      stealthBar.style.background = 'linear-gradient(90deg, #ff006e, #cc0058)'
      stealthBar.style.boxShadow = '0 0 10px #ff006e'
    } else if (stats.stealth < 60) {
      stealthBar.style.background = 'linear-gradient(90deg, #ffdd00, #cc9900)'
      stealthBar.style.boxShadow = '0 0 10px #ffdd00'
    }
  }
  
  // Update trust
  const trustBar = document.getElementById('trustBar')
  const trustValue = document.getElementById('trustValue')
  if (trustBar && trustValue) {
    trustBar.style.width = `${stats.trust}%`
    trustValue.textContent = `${stats.trust}%`
  }
  
  // Update time
  const timeBar = document.getElementById('timeBar')
  const timeValue = document.getElementById('timeValue')
  if (timeBar && timeValue) {
    const hours = Math.floor(stats.timeRemaining / 60)
    const minutes = stats.timeRemaining % 60
    const percentage = (stats.timeRemaining / 480) * 100
    
    timeBar.style.width = `${percentage}%`
    timeValue.textContent = `${hours}:${minutes.toString().padStart(2, '0')} hrs`
    
    // Change color based on time remaining
    if (percentage < 25) {
      timeBar.style.background = 'linear-gradient(90deg, #ff006e, #cc0058)'
      timeBar.style.boxShadow = '0 0 10px #ff006e'
      timeValue.style.color = '#ff006e'
      timeValue.classList.add('pulse-effect')
    } else if (percentage < 50) {
      timeBar.style.background = 'linear-gradient(90deg, #ffdd00, #cc9900)'
      timeBar.style.boxShadow = '0 0 10px #ffdd00'
    }
  }
}

function updateHistoryDisplay(): void {
  const { historyList } = window.app
  const historyListEl = document.getElementById('historyList')
  
  if (!historyListEl) return

  const checkpoints = historyList.getCheckpoints()
  
  if (checkpoints.length === 0) {
    historyListEl.innerHTML = `
      <div class="text-center py-4 mono-font" style="color: #666;">
        NO_SNAPSHOTS_FOUND
        <br>
        <span class="text-xs" style="color: #444;">Begin infiltration to create data states...</span>
      </div>
    `
    return
  }

  historyListEl.innerHTML = checkpoints.map((checkpoint: any, index: any) => `
    <div class="rounded-lg p-3 transition-all" style="background: rgba(26, 31, 58, 0.6); border: 1px solid #b300ff; border-left: 3px solid #b300ff; box-shadow: 0 0 10px rgba(179, 0, 255, 0.2);">
      <div class="flex items-center justify-between mb-1">
        <div class="text-sm font-medium mono-font" style="color: #00f5ff; text-shadow: 0 0 5px #00f5ff;">
          ${checkpoint.title}
        </div>
        <button 
          class="text-xs cyber-font px-2 py-1 transition-all"
          style="background: rgba(0, 255, 100, 0.2); color: #00ff64; border: 1px solid #00ff64; box-shadow: 0 0 5px rgba(0, 255, 100, 0.5); letter-spacing: 1px;"
          onmouseover="this.style.boxShadow='0 0 15px rgba(0, 255, 100, 0.8)'; this.style.transform='scale(1.05)'"
          onmouseout="this.style.boxShadow='0 0 5px rgba(0, 255, 100, 0.5)'; this.style.transform='scale(1)'"
          onclick="restoreCheckpoint(${index})"
        >
          RESTORE
        </button>
      </div>
      <div class="text-xs mono-font" style="color: #666;">
        ${historyList.formatCheckpointDisplay(checkpoint)}
      </div>
    </div>
  `).join('')
}
