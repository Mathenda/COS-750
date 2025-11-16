// Drag and Drop Memento Pattern Assessment
// Students arrange code lines to create a complete Memento implementation

export interface CodeLine {
  id: string
  code: string
  section: 'memento' | 'originator' | 'caretaker' | 'usage'
  lineNumber: number
}

export interface AssessmentState {
  memento: CodeLine[]
  originator: CodeLine[]
  caretaker: CodeLine[]
  usage: CodeLine[]
}

// Correct code implementation
const CORRECT_MEMENTO_CODE: CodeLine[] = [
  { id: 'm1', code: '// The memento class stores the past state of the text editor', section: 'memento', lineNumber: 1 },
  { id: 'm2', code: 'class TextMemento {', section: 'memento', lineNumber: 2 },
  { id: 'm3', code: 'private:', section: 'memento', lineNumber: 3 },
  { id: 'm4', code: '    string content;', section: 'memento', lineNumber: 4 },
  { id: 'm5', code: '    time_t timestamp;', section: 'memento', lineNumber: 5 },
  { id: 'm6', code: 'public:', section: 'memento', lineNumber: 6 },
  { id: 'm7', code: '    TextMemento(string content) {', section: 'memento', lineNumber: 7 },
  { id: 'm8', code: '        this->content = content;', section: 'memento', lineNumber: 8 },
  { id: 'm9', code: '        this->timestamp = time(0);', section: 'memento', lineNumber: 9 },
  { id: 'm10', code: '    }', section: 'memento', lineNumber: 10 },
  { id: 'm11', code: '    string getContent() { return content; }', section: 'memento', lineNumber: 11 },
  { id: 'm12', code: '    time_t getTimestamp() { return timestamp; }', section: 'memento', lineNumber: 12 },
  { id: 'm13', code: '};', section: 'memento', lineNumber: 13 }
]

const CORRECT_ORIGINATOR_CODE: CodeLine[] = [
  { id: 'o1', code: '// The originator holds important data that may change over time', section: 'originator', lineNumber: 1 },
  { id: 'o2', code: 'class TextEditor {', section: 'originator', lineNumber: 2 },
  { id: 'o3', code: 'private:', section: 'originator', lineNumber: 3 },
  { id: 'o4', code: '    string content;', section: 'originator', lineNumber: 4 },
  { id: 'o5', code: 'public:', section: 'originator', lineNumber: 5 },
  { id: 'o6', code: '    void write(string text) {', section: 'originator', lineNumber: 6 },
  { id: 'o7', code: '        content += text;', section: 'originator', lineNumber: 7 },
  { id: 'o8', code: '    }', section: 'originator', lineNumber: 8 },
  { id: 'o9', code: '    // Saves the current state inside a memento', section: 'originator', lineNumber: 9 },
  { id: 'o10', code: '    TextMemento* save() {', section: 'originator', lineNumber: 10 },
  { id: 'o11', code: '        return new TextMemento(content);', section: 'originator', lineNumber: 11 },
  { id: 'o12', code: '    }', section: 'originator', lineNumber: 12 },
  { id: 'o13', code: '    // Restores the state from a memento', section: 'originator', lineNumber: 13 },
  { id: 'o14', code: '    void restore(TextMemento* memento) {', section: 'originator', lineNumber: 14 },
  { id: 'o15', code: '        content = memento->getContent();', section: 'originator', lineNumber: 15 },
  { id: 'o16', code: '    }', section: 'originator', lineNumber: 16 },
  { id: 'o17', code: '    string getContent() { return content; }', section: 'originator', lineNumber: 17 },
  { id: 'o18', code: '};', section: 'originator', lineNumber: 18 }
]

const CORRECT_CARETAKER_CODE: CodeLine[] = [
  { id: 'c1', code: '// The caretaker stores and manages mementos', section: 'caretaker', lineNumber: 1 },
  { id: 'c2', code: 'class History {', section: 'caretaker', lineNumber: 2 },
  { id: 'c3', code: 'private:', section: 'caretaker', lineNumber: 3 },
  { id: 'c4', code: '    vector<TextMemento*> mementos;', section: 'caretaker', lineNumber: 4 },
  { id: 'c5', code: 'public:', section: 'caretaker', lineNumber: 5 },
  { id: 'c6', code: '    void backup(TextMemento* memento) {', section: 'caretaker', lineNumber: 6 },
  { id: 'c7', code: '        mementos.push_back(memento);', section: 'caretaker', lineNumber: 7 },
  { id: 'c8', code: '    }', section: 'caretaker', lineNumber: 8 },
  { id: 'c9', code: '    TextMemento* undo() {', section: 'caretaker', lineNumber: 9 },
  { id: 'c10', code: '        if (!mementos.empty()) {', section: 'caretaker', lineNumber: 10 },
  { id: 'c11', code: '            TextMemento* last = mementos.back();', section: 'caretaker', lineNumber: 11 },
  { id: 'c12', code: '            mementos.pop_back();', section: 'caretaker', lineNumber: 12 },
  { id: 'c13', code: '            return last;', section: 'caretaker', lineNumber: 13 },
  { id: 'c14', code: '        }', section: 'caretaker', lineNumber: 14 },
  { id: 'c15', code: '        return nullptr;', section: 'caretaker', lineNumber: 15 },
  { id: 'c16', code: '    }', section: 'caretaker', lineNumber: 16 },
  { id: 'c17', code: '};', section: 'caretaker', lineNumber: 17 }
]

const CORRECT_USAGE_CODE: CodeLine[] = [
  { id: 'u1', code: '// Create instances of editor and history', section: 'usage', lineNumber: 1 },
  { id: 'u2', code: 'TextEditor* editor = new TextEditor();', section: 'usage', lineNumber: 2 },
  { id: 'u3', code: 'History* history = new History();', section: 'usage', lineNumber: 3 },
  { id: 'u4', code: '// Write some text and save the state', section: 'usage', lineNumber: 4 },
  { id: 'u5', code: 'editor->write("Hello");', section: 'usage', lineNumber: 5 },
  { id: 'u6', code: 'history->backup(editor->save());', section: 'usage', lineNumber: 6 },
  { id: 'u7', code: '// Make another change and save', section: 'usage', lineNumber: 7 },
  { id: 'u8', code: 'editor->write(" World");', section: 'usage', lineNumber: 8 },
  { id: 'u9', code: 'history->backup(editor->save());', section: 'usage', lineNumber: 9 },
  { id: 'u10', code: '// Restore the previous state', section: 'usage', lineNumber: 10 },
  { id: 'u11', code: 'TextMemento* prevState = history->undo();', section: 'usage', lineNumber: 11 },
  { id: 'u12', code: 'if (prevState != nullptr) {', section: 'usage', lineNumber: 12 },
  { id: 'u13', code: '    editor->restore(prevState);', section: 'usage', lineNumber: 13 },
  { id: 'u14', code: '}', section: 'usage', lineNumber: 14 }
]

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export function getAllCodeLines(): CodeLine[] {
  return [
    ...CORRECT_MEMENTO_CODE,
    ...CORRECT_ORIGINATOR_CODE,
    ...CORRECT_CARETAKER_CODE,
    ...CORRECT_USAGE_CODE
  ]
}

export function getShuffledCodeLines(): CodeLine[] {
  const lines = getAllCodeLines()
  return shuffleArray(lines)
}

export function getCorrectImplementation(): AssessmentState {
  return {
    memento: CORRECT_MEMENTO_CODE,
    originator: CORRECT_ORIGINATOR_CODE,
    caretaker: CORRECT_CARETAKER_CODE,
    usage: CORRECT_USAGE_CODE
  }
}

export function validateAssessment(userState: AssessmentState): {
  isCorrect: boolean
  errors: string[]
  score: number
} {
  const errors: string[] = []
  let correctSections = 0

  // Validate Memento
  if (arraysEqual(userState.memento, CORRECT_MEMENTO_CODE)) {
    correctSections++
  } else {
    errors.push('Memento class is not correctly arranged')
  }

  // Validate Originator
  if (arraysEqual(userState.originator, CORRECT_ORIGINATOR_CODE)) {
    correctSections++
  } else {
    errors.push('TextEditor (Originator) class is not correctly arranged')
  }

  // Validate Caretaker
  if (arraysEqual(userState.caretaker, CORRECT_CARETAKER_CODE)) {
    correctSections++
  } else {
    errors.push('History (Caretaker) class is not correctly arranged')
  }

  // Usage is fixed - don't validate (already correct by default)
  const totalSections = 3
  const score = (correctSections / totalSections) * 100

  return {
    isCorrect: correctSections === totalSections,
    errors,
    score
  }
}

function arraysEqual(arr1: CodeLine[], arr2: CodeLine[]): boolean {
  if (arr1.length !== arr2.length) return false
  
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i].id !== arr2[i].id) return false
  }
  
  return true
}

export function renderDragDropAssessment(): string {
  // Get shuffled lines for each section separately
  const mementoLines = shuffleArray([...CORRECT_MEMENTO_CODE])
  const originatorLines = shuffleArray([...CORRECT_ORIGINATOR_CODE])
  const caretakerLines = shuffleArray([...CORRECT_CARETAKER_CODE])
  // Usage is fixed - no shuffling
  const usageLines = [...CORRECT_USAGE_CODE]
  
  return `
    <style>
      .drop-indicator {
        height: 3px;
        background: linear-gradient(90deg, transparent, #00f5ff, transparent);
        margin: 4px 0;
        opacity: 0;
        transition: opacity 0.2s ease;
        position: relative;
      }
      
      .drop-indicator.active {
        opacity: 1;
        box-shadow: 0 0 10px #00f5ff, 0 0 20px #00f5ff;
        animation: pulse 0.8s ease-in-out infinite;
      }
      
      @keyframes pulse {
        0%, 100% { box-shadow: 0 0 10px #00f5ff, 0 0 20px #00f5ff; }
        50% { box-shadow: 0 0 15px #00f5ff, 0 0 30px #00f5ff; }
      }
      
      .code-line.dragging {
        opacity: 0.5;
        transform: scale(0.95);
      }
      
      .code-line.drag-over-item {
        border-color: #00f5ff !important;
        background: rgba(0, 245, 255, 0.15) !important;
      }
    </style>
    
    <div class="min-h-screen p-6" style="background: linear-gradient(135deg, #0a0e27 0%, #1a1a2e 100%);">
      <!-- Header -->
      <div class="max-w-7xl mx-auto mb-8">
        <h2 class="text-3xl font-bold cyber-font mb-2" style="color: #00f5ff; letter-spacing: 3px;">
          FINAL_ASSESSMENT
        </h2>
        <p class="text-sm mono-font" style="color: #cccccc;">
          Arrange the code lines in the correct order within each section to complete the Memento pattern
        </p>
        <div class="mt-4 p-4 rounded" style="background: rgba(0, 245, 255, 0.1); border-left: 4px solid #00f5ff;">
          <p class="text-xs mono-font" style="color: #00f5ff;">
            💡 <strong>TIP:</strong> Each section already contains all its code lines—just drag them into the correct order!
          </p>
        </div>
      </div>

      <div class="max-w-7xl mx-auto">
        <!-- Drop Zones -->
        <div class="space-y-4">
          <!-- Memento Section -->
          <div class="p-4 rounded" style="background: rgba(255, 0, 110, 0.1); border: 2px solid #ff006e;">
            <h4 class="text-sm font-bold cyber-font mb-2" style="color: #ff006e;">
              1. MEMENTO_CLASS (${mementoLines.length} lines)
            </h4>
            <p class="text-xs mono-font mb-2" style="color: #999;">
              Arrange these lines to create the Memento class that stores state
            </p>
            <div 
              id="memento-zone" 
              class="min-h-[150px] p-3 rounded"
              style="background: rgba(0, 0, 0, 0.3); border: 2px dashed #ff006e;"
              ondrop="handleDrop(event)"
              ondragover="handleDragOver(event)"
              ondragleave="handleDragLeave(event)"
            >
              ${mementoLines.map(line => renderCodeLine(line)).join('')}
            </div>
          </div>

          <!-- Originator Section -->
          <div class="p-4 rounded" style="background: rgba(0, 245, 255, 0.1); border: 2px solid #00f5ff;">
            <h4 class="text-sm font-bold cyber-font mb-2" style="color: #00f5ff;">
              2. ORIGINATOR_CLASS (${originatorLines.length} lines)
            </h4>
            <p class="text-xs mono-font mb-2" style="color: #999;">
              Arrange these lines to create the TextEditor class
            </p>
            <div 
              id="originator-zone" 
              class="min-h-[150px] p-3 rounded"
              style="background: rgba(0, 0, 0, 0.3); border: 2px dashed #00f5ff;"
              ondrop="handleDrop(event)"
              ondragover="handleDragOver(event)"
              ondragleave="handleDragLeave(event)"
            >
              ${originatorLines.map(line => renderCodeLine(line)).join('')}
            </div>
          </div>

          <!-- Caretaker Section -->
          <div class="p-4 rounded" style="background: rgba(179, 0, 255, 0.1); border: 2px solid #b300ff;">
            <h4 class="text-sm font-bold cyber-font mb-2" style="color: #b300ff;">
              3. CARETAKER_CLASS (${caretakerLines.length} lines)
            </h4>
            <p class="text-xs mono-font mb-2" style="color: #999;">
              Arrange these lines to create the History class
            </p>
            <div 
              id="caretaker-zone" 
              class="min-h-[150px] p-3 rounded"
              style="background: rgba(0, 0, 0, 0.3); border: 2px dashed #b300ff;"
              ondrop="handleDrop(event)"
              ondragover="handleDragOver(event)"
              ondragleave="handleDragLeave(event)"
            >
              ${caretakerLines.map(line => renderCodeLine(line)).join('')}
            </div>
          </div>

          <!-- Usage Section (Fixed) -->
          <div class="p-4 rounded" style="background: rgba(0, 255, 136, 0.1); border: 2px solid #00ff88;">
            <h4 class="text-sm font-bold cyber-font mb-2" style="color: #00ff88;">
              4. USAGE_EXAMPLE ✓ (Fixed)
            </h4>
            <p class="text-xs mono-font mb-2" style="color: #999;">
              This section is already complete - focus on arranging the class structures above
            </p>
            <div 
              id="usage-zone" 
              class="min-h-[150px] p-3 rounded"
              style="background: rgba(0, 0, 0, 0.3); border: 2px solid #00ff88; opacity: 0.7;"
            >
              ${usageLines.map(line => renderFixedCodeLine(line)).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="max-w-7xl mx-auto mt-8 flex gap-4 justify-center">
        <button 
          onclick="resetAssessment()"
          class="px-6 py-3 rounded cyber-font font-bold"
          style="background: rgba(255, 255, 255, 0.1); color: #ffffff; border: 2px solid #666;"
        >
          RESET
        </button>
        <button 
          onclick="seeSolution()"
          class="px-6 py-3 rounded cyber-font font-bold"
          style="background: rgba(0, 255, 136, 0.1); color: #00ff88; border: 2px solid #00ff88;"
        >
          SEE SOLUTION
        </button>
        <button 
          onclick="simulateCode()"
          class="px-8 py-3 rounded cyber-font font-bold"
          style="background: linear-gradient(135deg, #00f5ff, #b300ff); color: #ffffff; border: 2px solid #00f5ff;"
        >
          SIMULATE &gt;&gt;
        </button>
      </div>

      <!-- Results -->
      <div id="simulation-results" class="max-w-7xl mx-auto mt-8 hidden"></div>
    </div>
    
    <script>
      let draggedElement = null;
      let dropIndicator = null;
      
      // Create drop indicator element
      function createDropIndicator() {
        if (!dropIndicator) {
          dropIndicator = document.createElement('div');
          dropIndicator.className = 'drop-indicator';
        }
        return dropIndicator;
      }
      
      window.handleDragStart = function(event, lineId) {
        draggedElement = event.target;
        draggedElement.classList.add('dragging');
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/html', lineId);
      };
      
      window.handleDragOver = function(event) {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
        
        if (!draggedElement) return;
        
        const zone = event.currentTarget;
        const afterElement = getDragAfterElement(zone, event.clientY);
        const indicator = createDropIndicator();
        
        // Remove any existing indicators
        document.querySelectorAll('.drop-indicator').forEach(el => el.remove());
        
        if (afterElement == null) {
          // Append to end
          zone.appendChild(indicator);
        } else {
          // Insert before the element
          zone.insertBefore(indicator, afterElement);
        }
        
        indicator.classList.add('active');
      };
      
      window.handleDragLeave = function(event) {
        // Only remove indicator if we're truly leaving the drop zone
        if (event.target === event.currentTarget) {
          const indicators = event.currentTarget.querySelectorAll('.drop-indicator');
          indicators.forEach(ind => ind.classList.remove('active'));
        }
      };
      
      window.handleDrop = function(event) {
        event.preventDefault();
        
        if (!draggedElement) return;
        
        const zone = event.currentTarget;
        const afterElement = getDragAfterElement(zone, event.clientY);
        
        // Remove all indicators
        document.querySelectorAll('.drop-indicator').forEach(el => el.remove());
        
        // Insert the dragged element
        if (afterElement == null) {
          zone.appendChild(draggedElement);
        } else {
          zone.insertBefore(draggedElement, afterElement);
        }
        
        draggedElement.classList.remove('dragging');
        draggedElement = null;
      };
      
      // Add dragend handler to clean up
      document.addEventListener('dragend', function(event) {
        if (event.target.classList.contains('code-line')) {
          event.target.classList.remove('dragging');
          document.querySelectorAll('.drop-indicator').forEach(el => el.remove());
          draggedElement = null;
        }
      });
      
      function getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('.code-line:not(.dragging)')];
        
        return draggableElements.reduce((closest, child) => {
          const box = child.getBoundingClientRect();
          const offset = y - box.top - box.height / 2;
          
          if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
          } else {
            return closest;
          }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
      }
    </script>
  `
}

function renderCodeLine(line: CodeLine): string {
  return `
    <div 
      id="line-${line.id}"
      class="code-line p-2 rounded cursor-move"
      style="background: rgba(255, 255, 255, 0.05); border: 1px solid #333; transition: all 0.2s ease; margin: 2px 0;"
      draggable="true"
      ondragstart="handleDragStart(event, '${line.id}')"
      ondragend="handleDragEnd(event)"
    >
      <code class="text-xs mono-font" style="color: #99ccff;">${escapeHtml(line.code || '&nbsp;')}</code>
    </div>
  `
}

function renderFixedCodeLine(line: CodeLine): string {
  return `
    <div 
      id="line-${line.id}"
      class="code-line p-2 rounded"
      style="background: rgba(0, 255, 136, 0.05); border: 1px solid #00ff88; transition: all 0.2s ease; margin: 2px 0; cursor: default;"
    >
      <code class="text-xs mono-font" style="color: #00ff88;">${escapeHtml(line.code || '&nbsp;')}</code>
    </div>
  `
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }
  return text.replace(/[&<>"']/g, m => map[m])
}

// Simulation logic
export class CodeSimulator {
  private simulationLog: string[] = []
  private executionSteps: Array<{
    log: string
    detail?: string
    memory: any
    delay: number
    checkError?: () => string | null
  }> = []

  simulate(state: AssessmentState): {
    success: boolean
    log: string[]
    output: string[]
    steps: Array<any>
    validation: any
  } {
    this.simulationLog = []
    this.executionSteps = []
    const output: string[] = []

    // Validate structure
    const validation = validateAssessment(state)
    
    // Build execution steps regardless of validation
    this.buildExecutionSteps(validation)

    return { 
      success: validation.isCorrect, 
      log: this.simulationLog, 
      output,
      steps: this.executionSteps,
      validation
    }
  }

  private buildExecutionSteps(validation: any): void {
    this.executionSteps = [
      { 
        log: '📦 Initializing TextEditor class...', 
        memory: { editor: { content: '""' } },
        delay: 800,
        checkError: () => {
          if (!validation.isCorrect && validation.errors.some((e: string) => e.includes('TextEditor'))) {
            return '❌ ERROR: TextEditor (Originator) class is not correctly arranged'
          }
          return null
        }
      },
      { 
        log: '📦 Initializing History class...', 
        memory: { editor: { content: '""' }, history: { mementos: '[]' } },
        delay: 800,
        checkError: () => {
          if (!validation.isCorrect && validation.errors.some((e: string) => e.includes('History'))) {
            return '❌ ERROR: History (Caretaker) class is not correctly arranged'
          }
          return null
        }
      },
      { 
        log: '✍️  Executing: editor.write("Hello")', 
        memory: { editor: { content: '"Hello"' }, history: { mementos: '[]' } },
        delay: 1000,
        checkError: () => {
          if (!validation.isCorrect && validation.errors.some((e: string) => e.includes('TextEditor'))) {
            return '❌ ERROR: write() method not properly defined in TextEditor'
          }
          return null
        }
      },
      { 
        log: '💾 Executing: editor.save()', 
        detail: 'Creating TextMemento snapshot...',
        memory: { editor: { content: '"Hello"' }, history: { mementos: '[]' }, activeMemento: { content: '"Hello"', timestamp: 'T1' } },
        delay: 1000,
        checkError: () => {
          if (!validation.isCorrect && validation.errors.some((e: string) => e.includes('Memento'))) {
            return '❌ ERROR: Memento class is not correctly arranged'
          }
          if (!validation.isCorrect && validation.errors.some((e: string) => e.includes('TextEditor'))) {
            return '❌ ERROR: save() method not properly defined in TextEditor'
          }
          return null
        }
      },
      { 
        log: '📥 Executing: history.backup(memento)', 
        detail: 'Storing memento in history...',
        memory: { editor: { content: '"Hello"' }, history: { mementos: '[M1: "Hello"]' } },
        delay: 1000,
        checkError: () => {
          if (!validation.isCorrect && validation.errors.some((e: string) => e.includes('History'))) {
            return '❌ ERROR: backup() method not properly defined in History'
          }
          return null
        }
      },
      { 
        log: '✍️  Executing: editor.write(" World")', 
        memory: { editor: { content: '"Hello World"' }, history: { mementos: '[M1: "Hello"]' } },
        delay: 1000
      },
      { 
        log: '💾 Executing: editor.save()', 
        detail: 'Creating TextMemento snapshot...',
        memory: { editor: { content: '"Hello World"' }, history: { mementos: '[M1: "Hello"]' }, activeMemento: { content: '"Hello World"', timestamp: 'T2' } },
        delay: 1000
      },
      { 
        log: '📥 Executing: history.backup(memento)', 
        detail: 'Storing memento in history...',
        memory: { editor: { content: '"Hello World"' }, history: { mementos: '[M1: "Hello", M2: "Hello World"]' } },
        delay: 1000
      },
      { 
        log: '⏮️  Executing: history.undo()', 
        detail: 'Retrieving last memento from stack...',
        memory: { editor: { content: '"Hello World"' }, history: { mementos: '[M1: "Hello"]' }, retrieved: { content: '"Hello World"', timestamp: 'T2' } },
        delay: 1000,
        checkError: () => {
          if (!validation.isCorrect && validation.errors.some((e: string) => e.includes('History'))) {
            return '❌ ERROR: undo() method not properly defined in History'
          }
          return null
        }
      },
      { 
        log: '🔄 Executing: editor.restore(memento)', 
        detail: 'Restoring editor state from memento...',
        memory: { editor: { content: '"Hello World"' }, history: { mementos: '[M1: "Hello"]' } },
        delay: 1000,
        checkError: () => {
          if (!validation.isCorrect && validation.errors.some((e: string) => e.includes('TextEditor'))) {
            return '❌ ERROR: restore() method not properly defined in TextEditor'
          }
          return null
        }
      },
      { 
        log: '✅ Simulation completed successfully!', 
        detail: 'Final state: editor.content = "Hello World"',
        memory: { editor: { content: '"Hello World"' }, history: { mementos: '[M1: "Hello"]' } },
        delay: 1500
      }
    ]
  }

  private log(message: string): void {
    this.simulationLog.push(message)
  }
}
