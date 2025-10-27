export function renderStoryPage(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
  app.innerHTML = `
    <div class="min-h-screen bg-gray-900 text-white">
      <!-- Navigation -->
      <nav class="bg-black/50 backdrop-blur-sm border-b border-gray-700">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-bold text-white">Adventure Story</h1>
            </div>
            <div class="flex items-center space-x-4">
              <button 
                class="text-gray-300 hover:text-white transition-colors"
                onclick="window.app.router.navigate('/')"
              >
                Home
              </button>
              <button 
                class="text-gray-300 hover:text-white transition-colors"
                onclick="window.app.router.navigate('/assessment')"
              >
                Assessment
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div class="max-w-7xl mx-auto px-4 py-8">
        <div class="grid lg:grid-cols-3 gap-8">
          <!-- Main Story Panel -->
          <div class="lg:col-span-2">
            <div class="bg-gray-800 rounded-lg p-6 mb-6">
              <!-- Player Info -->
              <div class="mb-6 p-4 bg-gray-700 rounded-lg">
                <div class="flex items-center justify-between mb-4">
                  <div>
                    <label for="playerName" class="block text-sm font-medium text-gray-300 mb-2">
                      Player Name:
                    </label>
                    <input 
                      type="text" 
                      id="playerName" 
                      class="bg-gray-600 text-white px-3 py-2 rounded border border-gray-500 focus:border-blue-500 focus:outline-none"
                      placeholder="Enter your name"
                      onchange="updatePlayerName(this.value)"
                    >
                  </div>
                  <button 
                    class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition-colors"
                    onclick="resetStory()"
                  >
                    Reset Story
                  </button>
                </div>
                <div id="playerInventory" class="text-sm text-gray-300">
                  <strong>Inventory:</strong> <span class="text-gray-400">Empty</span>
                </div>
              </div>

              <!-- Story Content -->
              <div id="storyContent" class="mb-6">
                <h2 id="chapterTitle" class="text-2xl font-bold mb-4 text-cyan-400">
                  Loading...
                </h2>
                <p id="chapterText" class="text-lg leading-relaxed mb-6 text-gray-200">
                  Initializing story...
                </p>
                <div id="storyChoices" class="space-y-3">
                  <!-- Choices will be populated by JavaScript -->
                </div>
              </div>

              <!-- Pattern Demonstration -->
              <div class="mt-8 p-4 bg-blue-900/20 border border-blue-700 rounded-lg">
                <h3 class="text-lg font-semibold text-blue-400 mb-2">
                  💡 Memento Pattern in Action
                </h3>
                <p class="text-sm text-blue-200">
                  Every choice you make creates a <strong>StoryCheckpoint</strong> (Memento) that captures 
                  your current state. The <strong>HistoryList</strong> (Caretaker) stores these checkpoints 
                  without knowing their internal structure, demonstrating proper encapsulation.
                </p>
              </div>
            </div>
          </div>

          <!-- Story History Panel -->
          <div class="lg:col-span-1">
            <div class="bg-gray-800 rounded-lg p-6 sticky top-8">
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-xl font-bold text-purple-400">Story History</h3>
                <button 
                  class="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 text-sm rounded transition-colors"
                  onclick="saveCheckpoint()"
                >
                  Save Checkpoint
                </button>
              </div>
              
              <div class="mb-4 p-3 bg-gray-700 rounded-lg">
                <div class="text-sm text-gray-300 mb-2">
                  <strong>Current Chapter:</strong> <span id="currentChapter">1</span>
                </div>
                <div class="text-sm text-gray-300">
                  <strong>Choices Made:</strong> <span id="choiceCount">0</span>
                </div>
              </div>

              <div id="historyList" class="space-y-2 max-h-96 overflow-y-auto">
                <div class="text-gray-400 text-center py-4">
                  No checkpoints saved yet.
                  <br>
                  <span class="text-xs">Make some choices to create history!</span>
                </div>
              </div>

              <div class="mt-6 p-3 bg-yellow-900/20 border border-yellow-700 rounded">
                <h4 class="text-sm font-semibold text-yellow-400 mb-1">Encapsulation Demo</h4>
                <p class="text-xs text-yellow-200">
                  The HistoryList cannot access private checkpoint data like inventory or chapter details - 
                  only public properties like timestamp and title.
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
    // Create checkpoint before making choice
    const checkpoint = storyEngine.createCheckpoint()
    historyList.addCheckpoint(checkpoint)
    
    // Make the choice
    storyEngine.makeChoice(choiceIndex)
  }

  ;(window as any).saveCheckpoint = () => {
    const checkpoint = storyEngine.createCheckpoint('Manual Save')
    historyList.addCheckpoint(checkpoint)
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

function updateStoryDisplay(): void {
  const { storyEngine } = window.app
  const currentChapter = storyEngine.getCurrentChapter()
  
  if (!currentChapter) {
    return
  }

  // Update chapter info
  const titleEl = document.getElementById('chapterTitle')
  const textEl = document.getElementById('chapterText')
  const choicesEl = document.getElementById('storyChoices')
  const currentChapterEl = document.getElementById('currentChapter')
  const choiceCountEl = document.getElementById('choiceCount')
  const inventoryEl = document.getElementById('playerInventory')

  if (titleEl) titleEl.textContent = currentChapter.title
  if (textEl) textEl.textContent = currentChapter.text
  if (currentChapterEl) currentChapterEl.textContent = storyEngine.getCurrentChapterNumber().toString()
  if (choiceCountEl) choiceCountEl.textContent = storyEngine.getChoicesMade().length.toString()

  // Update inventory
  if (inventoryEl) {
    const inventory = storyEngine.getPlayerInventory()
    const inventoryText = inventory.length > 0 
      ? inventory.join(', ') 
      : '<span class="text-gray-400">Empty</span>'
    inventoryEl.innerHTML = `<strong>Inventory:</strong> ${inventoryText}`
  }

  // Update choices
  if (choicesEl) {
    choicesEl.innerHTML = currentChapter.choices.map((choice: any, index: any) => {
      const isDisabled = choice.requiredItem && !storyEngine.hasItem(choice.requiredItem)
      const disabledClass = isDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'
      const disabledText = choice.requiredItem ? ` (Requires: ${choice.requiredItem})` : ''
      
      return `
        <button 
          class="w-full text-left p-4 bg-blue-700 ${disabledClass} text-white rounded-lg transition-colors"
          onclick="makeChoice(${index})"
          ${isDisabled ? 'disabled' : ''}
        >
          ${choice.text}${disabledText}
        </button>
      `
    }).join('')
  }
}

function updateHistoryDisplay(): void {
  const { historyList } = window.app
  const historyListEl = document.getElementById('historyList')
  
  if (!historyListEl) return

  const checkpoints = historyList.getCheckpoints()
  
  if (checkpoints.length === 0) {
    historyListEl.innerHTML = `
      <div class="text-gray-400 text-center py-4">
        No checkpoints saved yet.
        <br>
        <span class="text-xs">Make some choices to create history!</span>
      </div>
    `
    return
  }

  historyListEl.innerHTML = checkpoints.map((checkpoint: any, index: any) => `
    <div class="bg-gray-700 rounded-lg p-3 border border-gray-600">
      <div class="flex items-center justify-between mb-1">
        <div class="text-sm font-medium text-white">
          ${checkpoint.title}
        </div>
        <button 
          class="text-xs bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded transition-colors"
          onclick="restoreCheckpoint(${index})"
        >
          Restore
        </button>
      </div>
      <div class="text-xs text-gray-400">
        ${historyList.formatCheckpointDisplay(checkpoint)}
      </div>
    </div>
  `).join('')
}