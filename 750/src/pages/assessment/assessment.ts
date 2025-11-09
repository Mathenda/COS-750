export function renderAssessmentPage(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
  app.innerHTML = `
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
                class="mono-font transition-all"
                style="color: #b300ff; text-shadow: 0 0 10px #b300ff; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
                onmouseover="this.style.textShadow='0 0 20px #b300ff'"
                onmouseout="this.style.textShadow='0 0 10px #b300ff'"
                onclick="window.app.router.navigate('/story')"
              >
                &gt; INFILTRATE_
              </button>
              <button 
                class="mono-font transition-all relative"
                style="color: #ff006e; text-shadow: 0 0 10px #ff006e; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
                onclick="window.app.router.navigate('/assessment')"
              >
                <span style="position: relative; z-index: 1;">&gt; ASSESSMENT_</span>
                <div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 2px; background: #ff006e; transform: scaleX(1); transition: transform 0.3s;"></div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div class="max-w-5xl mx-auto px-4 py-12">
        <!-- Header -->
        <div class="text-center mb-16 relative">
          <!-- Status indicator -->
          <div class="inline-flex items-center gap-2 mb-6 px-6 py-3 rounded-full" style="background: rgba(255, 221, 0, 0.1); border: 1px solid #ffdd00; box-shadow: 0 0 20px rgba(255, 221, 0, 0.3);">
            <div style="width: 10px; height: 10px; border-radius: 50%; background: #ffdd00; box-shadow: 0 0 10px #ffdd00; animation: pulse 2s infinite;"></div>
            <span class="mono-font text-sm" style="color: #ffdd00; letter-spacing: 2px;">ASSESSMENT_MODE: ACTIVE</span>
          </div>
          
          <h1 class="text-5xl font-bold mb-6 cyber-font" style="color: #00f5ff; text-shadow: 0 0 30px #00f5ff; letter-spacing: 4px; font-family: 'Orbitron', monospace;">
            MEMENTO PATTERN
            <span style="display: block; margin-top: 10px; color: #ff006e; text-shadow: 0 0 30px #ff006e;">ASSESSMENT</span>
          </h1>
          
          <p class="text-xl mono-font" style="color: #cccccc; text-shadow: 0 0 5px rgba(0, 245, 255, 0.3);">
            Test your understanding of the Memento pattern implementation
          </p>
          
          <div style="height: 2px; width: 200px; background: linear-gradient(90deg, transparent, #00f5ff, transparent); margin: 20px auto 0;"></div>
        </div>

        <!-- Assessment Sections -->
        <div class="space-y-10">
          <!-- Diagnostic Question -->
          <div class="rounded-lg p-8 cyber-corner relative data-stream" style="background: linear-gradient(135deg, rgba(255, 221, 0, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #ffdd00; border-left: 6px solid #ffdd00; box-shadow: 0 0 30px rgba(255, 221, 0, 0.3), inset 0 0 30px rgba(255, 221, 0, 0.05);">
            <div style="position: absolute; top: -2px; right: -2px; width: 30px; height: 30px; border-top: 3px solid #00f5ff; border-right: 3px solid #00f5ff;"></div>
            <div style="position: absolute; bottom: -2px; left: -2px; width: 30px; height: 30px; border-bottom: 3px solid #ff006e; border-left: 3px solid #ff006e;"></div>
            
            <div class="flex items-center gap-4 mb-6">
              <h2 class="text-3xl font-bold cyber-font" style="color: #ffdd00; text-shadow: 0 0 20px #ffdd00; letter-spacing: 2px;">DIAGNOSTIC QUERY</h2>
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
                  Hint (Click to expand)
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
                  Sample Answer (Click to reveal)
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
          <div class="rounded-lg p-8 cyber-corner relative data-stream" style="background: linear-gradient(135deg, rgba(179, 0, 255, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #b300ff; border-left: 6px solid #b300ff; box-shadow: 0 0 30px rgba(179, 0, 255, 0.3), inset 0 0 30px rgba(179, 0, 255, 0.05);">
            <div style="position: absolute; top: -2px; right: -2px; width: 30px; height: 30px; border-top: 3px solid #00f5ff; border-right: 3px solid #00f5ff;"></div>
            <div style="position: absolute; bottom: -2px; left: -2px; width: 30px; height: 30px; border-bottom: 3px solid #ff006e; border-left: 3px solid #ff006e;"></div>
            
            <div class="flex items-center gap-4 mb-6">
              <h2 class="text-3xl font-bold cyber-font" style="color: #b300ff; text-shadow: 0 0 20px #b300ff; letter-spacing: 2px;">CODE CHALLENGE</h2>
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
                class="holo-button cyber-font"
                style="background: linear-gradient(135deg, rgba(179, 0, 255, 0.2), rgba(179, 0, 255, 0.1)); color: #b300ff; border: 2px solid #b300ff; padding: 10px 24px; font-size: 14px; letter-spacing: 2px; box-shadow: 0 0 20px rgba(179, 0, 255, 0.4);"
                onmouseover="this.style.boxShadow='0 0 30px rgba(179, 0, 255, 0.7)'; this.style.transform='translateY(-2px)'"
                onmouseout="this.style.boxShadow='0 0 20px rgba(179, 0, 255, 0.4)'; this.style.transform='translateY(0)'"
                onclick="validateCodeChallenge()"
              >
                VALIDATE_SOLUTION
              </button>
              <div id="validationResult" class="text-sm mono-font">
                <!-- Validation feedback will appear here -->
              </div>
            </div>

            <!-- Solution -->
            <div class="bg-gray-700 border border-gray-600 rounded-lg p-4">
              <details>
                <summary class="text-gray-300 font-semibold cursor-pointer hover:text-white">
                  Solution (Click to reveal)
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
          <div class="rounded-lg p-8 cyber-corner relative data-stream" style="background: linear-gradient(135deg, rgba(0, 255, 136, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #00ff88; border-left: 6px solid #00ff88; box-shadow: 0 0 30px rgba(0, 255, 136, 0.3), inset 0 0 30px rgba(0, 255, 136, 0.05);">
            <div style="position: absolute; top: -2px; right: -2px; width: 30px; height: 30px; border-top: 3px solid #00f5ff; border-right: 3px solid #00f5ff;"></div>
            <div style="position: absolute; bottom: -2px; left: -2px; width: 30px; height: 30px; border-bottom: 3px solid #ff006e; border-left: 3px solid #ff006e;"></div>
            
            <div class="flex items-center gap-4 mb-6">
              <h2 class="text-3xl font-bold cyber-font" style="color: #00ff88; text-shadow: 0 0 20px #00ff88; letter-spacing: 2px;">PATTERN UNDERSTANDING</h2>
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
                class="holo-button cyber-font"
                style="background: linear-gradient(135deg, rgba(0, 255, 136, 0.2), rgba(0, 255, 136, 0.1)); color: #00ff88; border: 2px solid #00ff88; padding: 10px 24px; font-size: 14px; letter-spacing: 2px; box-shadow: 0 0 20px rgba(0, 255, 136, 0.4);"
                onmouseover="this.style.boxShadow='0 0 30px rgba(0, 255, 136, 0.7)'; this.style.transform='translateY(-2px)'"
                onmouseout="this.style.boxShadow='0 0 20px rgba(0, 255, 136, 0.4)'; this.style.transform='translateY(0)'"
                onclick="checkAnswers()"
              >
                CHECK_ANSWERS
              </button>
              <div id="quizResults" class="mt-4">
                <!-- Results will appear here -->
              </div>
            </div>
          </div>
        </div>

        <!-- Progress Summary -->
        <div class="mt-16 rounded-lg p-8 cyber-corner relative" style="background: linear-gradient(135deg, rgba(0, 153, 255, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #0099ff; box-shadow: 0 0 30px rgba(0, 153, 255, 0.3), inset 0 0 30px rgba(0, 153, 255, 0.05);">
          <div style="position: absolute; top: -2px; left: -2px; width: 30px; height: 30px; border-top: 3px solid #00f5ff; border-left: 3px solid #00f5ff;"></div>
          <div style="position: absolute; bottom: -2px; right: -2px; width: 30px; height: 30px; border-bottom: 3px solid #ff006e; border-right: 3px solid #ff006e;"></div>
          
          <div class="flex items-center gap-3 mb-4">
            <div style="width: 10px; height: 10px; border-radius: 50%; background: #0099ff; box-shadow: 0 0 15px #0099ff; animation: pulse 2s infinite;"></div>
            <h2 class="text-2xl font-bold cyber-font" style="color: #0099ff; text-shadow: 0 0 20px #0099ff; letter-spacing: 2px;">ASSESSMENT PROGRESS</h2>
          </div>
          <div id="progressSummary" class="mono-font" style="color: #cccccc;">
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