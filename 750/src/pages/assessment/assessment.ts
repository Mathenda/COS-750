export function renderAssessmentPage(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
  app.innerHTML = `
    <div class="min-h-screen bg-gray-900 text-white">
      <!-- Navigation -->
      <nav class="bg-black/50 backdrop-blur-sm border-b border-gray-700">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-bold text-white">Assessment Module</h1>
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
                onclick="window.app.router.navigate('/story')"
              >
                Story
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div class="max-w-4xl mx-auto px-4 py-8">
        <!-- Header -->
        <div class="text-center mb-12">
          <h1 class="text-4xl font-bold mb-4 text-cyan-400">Memento Pattern Assessment</h1>
          <p class="text-xl text-gray-300">
            Test your understanding of the Memento pattern implementation
          </p>
        </div>

        <!-- Assessment Sections -->
        <div class="space-y-8">
          <!-- Diagnostic Question -->
          <div class="bg-gray-800 rounded-lg p-8 border border-yellow-500">
            <div class="flex items-center mb-6">
              <div class="bg-yellow-500 text-black rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">
                1
              </div>
              <h2 class="text-2xl font-bold text-yellow-400">Diagnostic Question</h2>
            </div>
            
            <div class="mb-6">
              <h3 class="text-lg font-semibold text-white mb-4">
                Encapsulation Analysis
              </h3>
              <p class="text-gray-300 mb-6 leading-relaxed">
                Look at the HistoryList (Caretaker) and StoryCheckpoint (Memento) classes in our implementation. 
                Why can the HistoryList not read or change the player's inventory inside the checkpoint? 
                Provide an example of TypeScript/JavaScript code that demonstrates this encapsulation effect.
              </p>
              
              <textarea 
                id="diagnosticAnswer"
                class="w-full h-32 bg-gray-700 text-white p-4 rounded-lg border border-gray-600 focus:border-yellow-500 focus:outline-none"
                placeholder="Explain the encapsulation mechanism and provide a code example..."
              ></textarea>
            </div>

            <!-- Hint Section -->
            <div class="bg-yellow-900/20 border border-yellow-600 rounded-lg p-4 mb-4">
              <details>
                <summary class="text-yellow-400 font-semibold cursor-pointer hover:text-yellow-300">
                  💡 Hint (Click to expand)
                </summary>
                <div class="mt-3 text-yellow-200 text-sm">
                  Consider how private fields work in TypeScript classes and how the StoryCheckpoint 
                  interface only exposes certain methods. Think about what happens when HistoryList 
                  tries to access checkpoint.chapter or checkpoint.playerInventory directly.
                </div>
              </details>
            </div>

            <!-- Sample Answer -->
            <div class="bg-gray-700 border border-gray-600 rounded-lg p-4">
              <details>
                <summary class="text-gray-300 font-semibold cursor-pointer hover:text-white">
                  📝 Sample Answer (Click to reveal)
                </summary>
                <div class="mt-3 text-gray-200 text-sm">
                  <p class="mb-3">
                    The HistoryList cannot access the player's inventory because of TypeScript's encapsulation through private fields and interface design:
                  </p>
                  <pre class="bg-gray-800 p-3 rounded text-green-400 text-xs overflow-x-auto"><code>// This works - HistoryList can access public interface
const timestamp = checkpoint.timestamp;
const title = checkpoint.title;

// This fails - TypeScript prevents access to private data
// const inventory = checkpoint.playerInventory; // Error!
// const chapter = checkpoint.chapter; // Error!

// Only StoryEngine can restore state via the public restore method
checkpoint.restore(storyEngine);</code></pre>
                  <p class="mt-3">
                    The ConcreteStoryCheckpoint class keeps state data private, while the StoryCheckpoint interface 
                    only exposes safe methods, ensuring the Caretaker cannot violate encapsulation.
                  </p>
                </div>
              </details>
            </div>
          </div>

          <!-- Code Challenge -->
          <div class="bg-gray-800 rounded-lg p-8 border border-purple-500">
            <div class="flex items-center mb-6">
              <div class="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">
                2
              </div>
              <h2 class="text-2xl font-bold text-purple-400">Code Challenge</h2>
            </div>
            
            <div class="mb-6">
              <h3 class="text-lg font-semibold text-white mb-4">
                Extend the Memento Pattern
              </h3>
              <p class="text-gray-300 mb-6 leading-relaxed">
                Currently, the StoryEngine can save the player's chapter, inventory, and choices, but it can't save the player's name. 
                Modify the StoryEngine and StoryCheckpoint classes to include the playerName string in the saved state.
              </p>
              
              <div class="grid md:grid-cols-2 gap-6">
                <!-- StoryEngine Modification -->
                <div>
                  <h4 class="text-purple-300 font-semibold mb-3">Modify StoryEngine class:</h4>
                  <textarea 
                    id="storyEngineCode"
                    class="w-full h-40 bg-gray-700 text-white p-4 rounded-lg border border-gray-600 focus:border-purple-500 focus:outline-none font-mono text-sm"
                    placeholder="// Add your StoryEngine modifications here
// Focus on the createCheckpoint and restoreFromCheckpoint methods"
                  ></textarea>
                </div>
                
                <!-- StoryCheckpoint Modification -->
                <div>
                  <h4 class="text-purple-300 font-semibold mb-3">Modify StoryCheckpoint class:</h4>
                  <textarea 
                    id="storyCheckpointCode"
                    class="w-full h-40 bg-gray-700 text-white p-4 rounded-lg border border-gray-600 focus:border-purple-500 focus:outline-none font-mono text-sm"
                    placeholder="// Add your StoryCheckpoint modifications here
// Remember to maintain encapsulation principles"
                  ></textarea>
                </div>
              </div>
            </div>

            <!-- Validation -->
            <div class="flex justify-between items-center mb-4">
              <button 
                class="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors"
                onclick="validateCodeChallenge()"
              >
                Validate Solution
              </button>
              <div id="validationResult" class="text-sm">
                <!-- Validation feedback will appear here -->
              </div>
            </div>

            <!-- Solution -->
            <div class="bg-gray-700 border border-gray-600 rounded-lg p-4">
              <details>
                <summary class="text-gray-300 font-semibold cursor-pointer hover:text-white">
                  💡 Solution (Click to reveal)
                </summary>
                <div class="mt-3 text-gray-200 text-sm">
                  <div class="grid md:grid-cols-2 gap-4">
                    <div>
                      <h5 class="text-purple-300 font-semibold mb-2">StoryEngine Updates:</h5>
                      <pre class="bg-gray-800 p-3 rounded text-green-400 text-xs overflow-x-auto"><code>// In createCheckpoint method:
return new ConcreteStoryCheckpoint(
  this.chapter,
  this.playerInventory,
  this.choicesMade,
  this.playerName, // Add this line
  checkpointTitle
);

// In restoreFromCheckpoint method:
public restoreFromCheckpoint(
  chapter: number, 
  inventory: string[], 
  choices: number[], 
  playerName: string // Add this parameter
): void {
  this.chapter = chapter;
  this.playerInventory = [...inventory];
  this.choicesMade = [...choices];
  this.playerName = playerName; // Add this line
  this.notifyStateChanged();
}</code></pre>
                    </div>
                    <div>
                      <h5 class="text-purple-300 font-semibold mb-2">ConcreteStoryCheckpoint Updates:</h5>
                      <pre class="bg-gray-800 p-3 rounded text-green-400 text-xs overflow-x-auto"><code>// Constructor already includes playerName parameter

// In restore method:
public restore(engine: StoryEngine): void {
  engine.restoreFromCheckpoint(
    this.chapter,
    this.playerInventory,
    this.choicesMade,
    this.playerName // Add this line
  );
}</code></pre>
                    </div>
                  </div>
                </div>
              </details>
            </div>
          </div>

          <!-- Pattern Understanding Check -->
          <div class="bg-gray-800 rounded-lg p-8 border border-green-500">
            <div class="flex items-center mb-6">
              <div class="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">
                3
              </div>
              <h2 class="text-2xl font-bold text-green-400">Pattern Understanding</h2>
            </div>
            
            <div class="space-y-6">
              <div>
                <h3 class="text-lg font-semibold text-white mb-4">
                  Multiple Choice: When to Use Memento Pattern
                </h3>
                <div class="space-y-3">
                  <label class="flex items-center space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-700">
                    <input type="radio" name="whenToUse" value="a" class="text-green-500">
                    <span>When you need to share object state between multiple classes</span>
                  </label>
                  <label class="flex items-center space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-700">
                    <input type="radio" name="whenToUse" value="b" class="text-green-500">
                    <span>When you need to save and restore object state without exposing internal structure</span>
                  </label>
                  <label class="flex items-center space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-700">
                    <input type="radio" name="whenToUse" value="c" class="text-green-500">
                    <span>When you need to create multiple instances of the same object</span>
                  </label>
                  <label class="flex items-center space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-700">
                    <input type="radio" name="whenToUse" value="d" class="text-green-500">
                    <span>When you need to modify object behavior at runtime</span>
                  </label>
                </div>
              </div>

              <div>
                <h3 class="text-lg font-semibold text-white mb-4">
                  True/False: Pattern Principles
                </h3>
                <div class="space-y-3">
                  <label class="flex items-center space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-700">
                    <input type="checkbox" name="principles" value="1" class="text-green-500">
                    <span>The Caretaker should be able to modify memento contents directly</span>
                  </label>
                  <label class="flex items-center space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-700">
                    <input type="checkbox" name="principles" value="2" class="text-green-500">
                    <span>The Originator creates and restores from mementos</span>
                  </label>
                  <label class="flex items-center space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-700">
                    <input type="checkbox" name="principles" value="3" class="text-green-500">
                    <span>Mementos should expose their internal state publicly</span>
                  </label>
                  <label class="flex items-center space-x-3 cursor-pointer p-3 rounded-lg hover:bg-gray-700">
                    <input type="checkbox" name="principles" value="4" class="text-green-500">
                    <span>The pattern supports undo/redo functionality</span>
                  </label>
                </div>
              </div>

              <button 
                class="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors"
                onclick="checkAnswers()"
              >
                Check Answers
              </button>
              <div id="quizResults" class="mt-4">
                <!-- Results will appear here -->
              </div>
            </div>
          </div>
        </div>

        <!-- Progress Summary -->
        <div class="mt-12 bg-gray-800 rounded-lg p-6 border border-blue-500">
          <h2 class="text-xl font-bold text-blue-400 mb-4">Assessment Progress</h2>
          <div id="progressSummary" class="text-gray-300">
            Complete the sections above to see your progress summary.
          </div>
        </div>
      </div>
    </div>
  `

  // Initialize assessment functionality
  initializeAssessment()
}

function initializeAssessment(): void {
  // Set up global functions for HTML onclick handlers
  ;(window as any).validateCodeChallenge = () => {
    const storyEngineCode = (document.getElementById('storyEngineCode') as HTMLTextAreaElement)?.value || ''
    const storyCheckpointCode = (document.getElementById('storyCheckpointCode') as HTMLTextAreaElement)?.value || ''
    const resultEl = document.getElementById('validationResult')
    
    if (!resultEl) return

    // Simple validation - check for key concepts
    const hasPlayerNameInCreate = storyEngineCode.includes('playerName') && storyEngineCode.includes('createCheckpoint')
    const hasPlayerNameInRestore = storyEngineCode.includes('playerName') && storyEngineCode.includes('restoreFromCheckpoint')
    const hasCheckpointRestore = storyCheckpointCode.includes('playerName') && storyCheckpointCode.includes('restore')
    
    if (hasPlayerNameInCreate && hasPlayerNameInRestore && hasCheckpointRestore) {
      resultEl.innerHTML = '<span class="text-green-400">✅ Solution looks good! Player name is properly included.</span>'
    } else {
      resultEl.innerHTML = '<span class="text-red-400">❌ Check your solution - make sure playerName is included in both create and restore operations.</span>'
    }
  }

  ;(window as any).checkAnswers = () => {
    const resultsEl = document.getElementById('quizResults')
    if (!resultsEl) return

    // Check multiple choice
    const whenToUse = document.querySelector('input[name="whenToUse"]:checked') as HTMLInputElement
    const correctWhenToUse = whenToUse?.value === 'b'

    // Check true/false (correct answers: 2 and 4)
    const principles = Array.from(document.querySelectorAll('input[name="principles"]:checked')) as HTMLInputElement[]
    const principleValues = principles.map(p => p.value)
    const correctPrinciples = principleValues.includes('2') && principleValues.includes('4') && 
                            !principleValues.includes('1') && !principleValues.includes('3')

    const score = (correctWhenToUse ? 1 : 0) + (correctPrinciples ? 1 : 0)
    const maxScore = 2

    resultsEl.innerHTML = `
      <div class="bg-gray-700 rounded-lg p-4">
        <h4 class="font-semibold mb-2">Quiz Results: ${score}/${maxScore}</h4>
        <div class="text-sm space-y-1">
          <div class="${correctWhenToUse ? 'text-green-400' : 'text-red-400'}">
            ${correctWhenToUse ? '✅' : '❌'} Multiple Choice: ${correctWhenToUse ? 'Correct!' : 'The correct answer is (b) - saving and restoring state without exposing internal structure'}
          </div>
          <div class="${correctPrinciples ? 'text-green-400' : 'text-red-400'}">
            ${correctPrinciples ? '✅' : '❌'} True/False: ${correctPrinciples ? 'Correct!' : 'Correct answers: Only statements 2 and 4 are true'}
          </div>
        </div>
      </div>
    `
  }
}