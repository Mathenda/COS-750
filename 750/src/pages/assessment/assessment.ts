// Final Assessment Page - Drag and Drop Memento Pattern Implementation
import { renderNavbar } from '../../components/navbar'
import { 
  renderDragDropAssessment, 
  getAllCodeLines,
  CodeSimulator,
  getCorrectImplementation,
  type AssessmentState
} from '../../components/minigames/dragDropAssessment'
import { progressService } from '../../services/ProgressService'

let currentDraggedId: string | null = null
let placeholder: HTMLElement | null = null

export function renderAssessmentPage(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
  app.innerHTML = `
    ${renderNavbar()}
    ${renderDragDropAssessment()}
  `

  // Make getCorrectImplementation globally available
  ;(window as any).getCorrectImplementation = getCorrectImplementation

  // Set up drag and drop handlers
  setupDragAndDrop()
}

function setupDragAndDrop(): void {
  // Create a single placeholder element to be reused
  placeholder = document.createElement('div')
  placeholder.className = 'drop-indicator active'
  placeholder.style.cssText = `
    height: 3px;
    background: linear-gradient(90deg, transparent, #00f5ff, transparent);
    margin: 4px 0;
    box-shadow: 0 0 15px #00f5ff, 0 0 30px #00f5ff;
    position: relative;
    animation: pulse 0.8s ease-in-out infinite;
  `

  // Make functions globally available
  ;(window as any).handleDragStart = (event: DragEvent, lineId: string) => {
    currentDraggedId = lineId
    event.dataTransfer!.effectAllowed = 'move'
    const target = event.target as HTMLElement
    // Use a timeout to allow the browser to create the drag image
    setTimeout(() => {
      target.classList.add('dragging')
    }, 0)
  }

  ;(window as any).handleDragEnd = (event: DragEvent) => {
    const dragged = event.target as HTMLElement
    if (dragged) {
      dragged.classList.remove('dragging')
    }
    removePlaceholder()
    currentDraggedId = null
  }

  ;(window as any).handleDragOver = (event: DragEvent) => {
    event.preventDefault()
    event.dataTransfer!.dropEffect = 'move'
    
    const target = event.target as HTMLElement
    const dropZone = target.closest('[id$="-zone"]') as HTMLElement
    if (!dropZone || !placeholder) return

    // Add visual feedback to drop zone
    dropZone.classList.add('drag-over')

    // Remove placeholder from anywhere it might be
    if (placeholder.parentNode) {
      placeholder.parentNode.removeChild(placeholder)
    }

    const afterElement = getDragAfterElement(dropZone, event.clientY)
    if (afterElement == null) {
      dropZone.appendChild(placeholder)
    } else {
      dropZone.insertBefore(placeholder, afterElement)
    }
  }

  ;(window as any).handleDragLeave = (event: DragEvent) => {
    const relatedTarget = event.relatedTarget as HTMLElement
    const currentTarget = event.currentTarget as HTMLElement
    
    // Only remove drag-over if we're actually leaving the zone
    if (!currentTarget.contains(relatedTarget)) {
      currentTarget.classList.remove('drag-over')
    }
  }

  ;(window as any).handleDrop = (event: DragEvent) => {
    event.preventDefault()
    const dropZone = (event.currentTarget as HTMLElement).closest('[id$="-zone"]')
    if (!dropZone) return
    
    dropZone.classList.remove('drag-over')
    
    if (!currentDraggedId) return

    const draggedElement = document.querySelector('.dragging')
    if (!draggedElement) return

    // Move the dragged element to the placeholder's position
    if (placeholder && placeholder.parentNode === dropZone) {
      dropZone.insertBefore(draggedElement, placeholder)
    }

    // Clean up
    removePlaceholder()
    draggedElement.classList.remove('dragging')
    currentDraggedId = null
  }

  ;(window as any).resetAssessment = () => {
    // Re-render the entire page to get new shuffled order
    renderAssessmentPage()
  }

  ;(window as any).seeSolution = () => {
    // Get the correct implementation
    const correctState = (window as any).getCorrectImplementation()
    
    // Clear all zones
    const zones = [
      { id: 'memento-zone', lines: correctState.memento },
      { id: 'originator-zone', lines: correctState.originator },
      { id: 'caretaker-zone', lines: correctState.caretaker },
      { id: 'usage-zone', lines: correctState.usage }
    ]
    
    zones.forEach(({ id, lines }) => {
      const zone = document.getElementById(id)
      if (zone) {
        // Clear the zone
        zone.innerHTML = ''
        
        // Add lines in correct order
        lines.forEach((line: any) => {
          const lineElement = document.createElement('div')
          lineElement.id = `line-${line.id}`
          lineElement.className = 'code-line p-2 rounded cursor-move'
          lineElement.style.cssText = 'background: rgba(255, 255, 255, 0.05); border: 1px solid #333; transition: all 0.2s ease; margin: 2px 0;'
          lineElement.draggable = true
          lineElement.ondragstart = (e) => (window as any).handleDragStart(e, line.id)
          lineElement.ondragend = (e) => (window as any).handleDragEnd(e)
          
          const codeElement = document.createElement('code')
          codeElement.className = 'text-xs mono-font'
          codeElement.style.color = '#99ccff'
          codeElement.textContent = line.code || ' '
          
          lineElement.appendChild(codeElement)
          zone.appendChild(lineElement)
        })
      }
    })
    
    // Show success message
    const resultsContainer = document.getElementById('simulation-results')
    if (resultsContainer) {
      resultsContainer.innerHTML = `
        <div class="p-6 rounded" style="background: rgba(0, 255, 136, 0.1); border: 2px solid #00ff88;">
          <h3 class="text-xl font-bold cyber-font mb-4" style="color: #00ff88;">
            ✅ SOLUTION_REVEALED
          </h3>
          <p class="text-sm mono-font" style="color: #cccccc;">
            All sections have been arranged in the correct order. Study the solution and try the SIMULATE button to see it in action!
          </p>
        </div>
      `
      resultsContainer.classList.remove('hidden')
      resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }

  ;(window as any).simulateCode = async () => {
    const state = getCurrentAssessmentState()
    const simulator = new CodeSimulator()
    const result = simulator.simulate(state)

    console.log('Simulation result:', result)

    await displayAnimatedSimulation(result, result.steps)

    // If successful, mark as completed and show completion page
    if (result.success) {
      console.log('Marking task as complete and showing modal...')
      progressService.completeTask(4, 'task-4-final')
      
      // Show completion modal after a delay
      setTimeout(() => {
        console.log('Showing completion modal')
        showCompletionModal()
      }, 3000)
    }
  }
}

function getDragAfterElement(container: Element, y: number): Element | null {
  const draggableElements = [...container.querySelectorAll('.code-line:not(.dragging)')]

  return draggableElements.reduce<{ offset: number; element: Element | null }>((closest, child) => {
    const box = child.getBoundingClientRect()
    const offset = y - box.top - box.height / 2
    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child }
    } else {
      return closest
    }
  }, { offset: Number.NEGATIVE_INFINITY, element: null }).element
}

function removePlaceholder(): void {
  if (placeholder && placeholder.parentNode) {
    placeholder.parentNode.removeChild(placeholder)
  }
}

function getCurrentAssessmentState(): AssessmentState {
  const state: AssessmentState = {
    memento: [],
    originator: [],
    caretaker: [],
    usage: []
  }

  // Get all code lines
  const allLines = getAllCodeLines()
  const lineMap = new Map(allLines.map(line => [line.id, line]))

  // Extract lines from each zone
  const zones: Array<{ zoneId: string; key: keyof AssessmentState }> = [
    { zoneId: 'memento-zone', key: 'memento' },
    { zoneId: 'originator-zone', key: 'originator' },
    { zoneId: 'caretaker-zone', key: 'caretaker' },
    { zoneId: 'usage-zone', key: 'usage' }
  ]

  zones.forEach(({ zoneId, key }) => {
    const zone = document.getElementById(zoneId)
    if (zone) {
      const lineElements = zone.querySelectorAll('.code-line')
      lineElements.forEach(elem => {
        const id = elem.id.replace('line-', '')
        const line = lineMap.get(id)
        if (line) {
          state[key].push(line)
        }
      })
    }
  })

  return state
}

async function displayAnimatedSimulation(result: {
  success: boolean
  log: string[]
  output: string[]
  steps?: Array<any>
  validation?: any
}, providedSteps?: Array<any>): Promise<void> {
  const resultsContainer = document.getElementById('simulation-results')
  if (!resultsContainer) return

  const stepsToUse = providedSteps || result.steps || []
  const accentColor = '#00f5ff'
  const bgColor = 'rgba(0, 245, 255, 0.1)'

  // Initial setup with animation ready state
  resultsContainer.innerHTML = `
    <style>
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes typewriter {
        from { width: 0; }
        to { width: 100%; }
      }
      @keyframes blink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0; }
      }
      @keyframes pulse-glow {
        0%, 100% { box-shadow: 0 0 5px currentColor; }
        50% { box-shadow: 0 0 20px currentColor, 0 0 30px currentColor; }
      }
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
      }
      .sim-line {
        animation: fadeInUp 0.3s ease-out forwards;
        opacity: 0;
      }
      .sim-error {
        animation: fadeInUp 0.3s ease-out forwards, shake 0.5s ease-in-out;
        opacity: 0;
      }
      .typing-cursor {
        display: inline-block;
        width: 8px;
        height: 1em;
        background: #00f5ff;
        margin-left: 2px;
        animation: blink 1s infinite;
      }
      .memory-box {
        border: 2px solid #00f5ff;
        padding: 12px;
        margin: 8px 0;
        border-radius: 4px;
        background: rgba(0, 245, 255, 0.05);
      }
      .stack-item {
        padding: 6px 12px;
        margin: 4px 0;
        background: rgba(179, 0, 255, 0.2);
        border-left: 3px solid #b300ff;
        border-radius: 2px;
      }
    </style>
    <div class="p-6 rounded" style="background: ${bgColor}; border: 2px solid ${accentColor};">
      <h3 class="text-xl font-bold cyber-font mb-4" style="color: ${accentColor};">
        🔄 RUNNING_SIMULATION...
      </h3>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Execution Trace -->
        <div class="lg:col-span-2">
          <h4 class="text-sm font-bold cyber-font mb-3" style="color: #00f5ff;">
            ⚡ EXECUTION_TRACE
          </h4>
          <div id="execution-log" class="p-4 rounded" style="background: rgba(0, 0, 0, 0.5); min-height: 400px; max-height: 500px; overflow-y: auto;">
            <div class="typing-cursor"></div>
          </div>
        </div>

        <!-- Memory State -->
        <div>
          <h4 class="text-sm font-bold cyber-font mb-3" style="color: #b300ff;">
            💾 MEMORY_STATE
          </h4>
          <div id="memory-state" class="p-4 rounded" style="background: rgba(0, 0, 0, 0.5); min-height: 400px;">
            <p class="text-xs mono-font" style="color: #666;">Waiting for execution...</p>
          </div>
        </div>
      </div>
    </div>
  `

  resultsContainer.classList.remove('hidden')
  resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' })

  // Animate the simulation
  const executionLog = document.getElementById('execution-log')
  const memoryState = document.getElementById('memory-state')
  if (!executionLog || !memoryState) return

  executionLog.innerHTML = ''

  let failed = false

  for (let i = 0; i < stepsToUse.length; i++) {
    const step = stepsToUse[i]
    
    // Check if there's an error at this step
    const error = step.checkError ? step.checkError() : null
    
    if (error) {
      // Add error log entry
      const errorEntry = document.createElement('div')
      errorEntry.className = 'sim-error'
      errorEntry.style.animationDelay = '0s'
      errorEntry.innerHTML = `
        <div class="mb-2 p-3 rounded" style="background: rgba(255, 0, 110, 0.2); border: 2px solid #ff006e;">
          <span class="text-xs mono-font" style="color: #ff006e;">⚠️</span>
          <span class="text-xs mono-font font-bold" style="color: #ff006e;">${error}</span>
        </div>
      `
      executionLog.appendChild(errorEntry)
      
      failed = true
      
      // Wait a bit to show the error
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Show failure summary
      const header = resultsContainer.querySelector('h3')
      if (header) {
        header.innerHTML = '❌ SIMULATION_FAILED'
        header.style.color = '#ff006e'
      }
      
      const parent = resultsContainer.querySelector('.p-6') as HTMLElement
      if (parent) {
        parent.style.background = 'rgba(255, 0, 110, 0.1)'
        parent.style.borderColor = '#ff006e'
        
        const summary = document.createElement('div')
        summary.className = 'mt-6 p-4 rounded'
        summary.style.cssText = 'background: rgba(255, 0, 110, 0.2); animation: fadeInUp 0.5s ease-out;'
        summary.innerHTML = `
          <p class="text-lg font-bold cyber-font mb-2" style="color: #ff006e;">
            ❌ EXECUTION FAILED
          </p>
          <p class="text-sm mono-font mb-3" style="color: #cccccc;">
            The simulation encountered an error during execution.
          </p>
          <div class="text-xs mono-font p-3 rounded" style="background: rgba(0, 0, 0, 0.3); color: #999;">
            ${result.validation?.errors?.map((e: string) => `• ${e}`).join('<br>') || 'Check your code arrangement'}
          </div>
        `
        parent.appendChild(summary)
      }
      
      break
    }
    
    // Add log entry (normal step)
    const logEntry = document.createElement('div')
    logEntry.className = 'sim-line'
    logEntry.style.animationDelay = '0s'
    logEntry.innerHTML = `
      <div class="mb-2">
        <span class="text-xs mono-font" style="color: #00f5ff;">▸</span>
        <span class="text-xs mono-font" style="color: #99ccff;">${step.log}</span>
      </div>
      ${step.detail ? `<div class="ml-4 text-xs mono-font" style="color: #666;">  ${step.detail}</div>` : ''}
    `
    executionLog.appendChild(logEntry)
    
    // Update memory state
    updateMemoryState(memoryState, step.memory)
    
    // Scroll to bottom
    executionLog.scrollTop = executionLog.scrollHeight
    
    await new Promise(resolve => setTimeout(resolve, step.delay))
  }

  // Show completion message if successful
  if (!failed && result.success) {
    console.log('Simulation successful, updating UI...')
    
    // Update header
    const header = resultsContainer.querySelector('h3')
    if (header) {
      header.innerHTML = '✅ SIMULATION_SUCCESS'
      header.style.color = '#00ff88'
      console.log('Header updated')
    }
    
    // Update container styling
    const parent = resultsContainer.querySelector('.p-6') as HTMLElement
    if (parent) {
      parent.style.background = 'rgba(0, 255, 136, 0.1)'
      parent.style.borderColor = '#00ff88'
      console.log('Parent styling updated')
      
      // Add congratulations message
      setTimeout(() => {
        const completionDiv = document.createElement('div')
        completionDiv.className = 'mt-6 p-4 rounded text-center'
        completionDiv.style.cssText = 'background: rgba(0, 255, 136, 0.2); animation: fadeInUp 0.5s ease-out;'
        completionDiv.innerHTML = `
          <p class="text-lg font-bold cyber-font mb-2" style="color: #00ff88;">
            🎉 CONGRATULATIONS!
          </p>
          <p class="text-sm mono-font" style="color: #cccccc;">
            You have successfully implemented the complete Memento pattern!
          </p>
        `
        parent.appendChild(completionDiv)
        console.log('Congratulations message added')
      }, 500)
    }
  } else {
    console.log('Simulation result:', { failed, success: result.success })
  }
}

function updateMemoryState(container: HTMLElement, state: any): void {
  let html = ''
  
  if (state.editor) {
    html += `
      <div class="memory-box">
        <div class="text-xs font-bold cyber-font mb-2" style="color: #00f5ff;">TextEditor Instance</div>
        <div class="text-xs mono-font" style="color: #99ccff;">content: ${state.editor.content}</div>
      </div>
    `
  }
  
  if (state.history) {
    html += `
      <div class="memory-box">
        <div class="text-xs font-bold cyber-font mb-2" style="color: #b300ff;">History Instance</div>
        <div class="text-xs mono-font" style="color: #99ccff;">mementos:</div>
        <div class="ml-2 text-xs mono-font" style="color: #999;">${state.history.mementos}</div>
      </div>
    `
  }
  
  if (state.activeMemento) {
    html += `
      <div class="memory-box" style="border-color: #00ff88; background: rgba(0, 255, 136, 0.1);">
        <div class="text-xs font-bold cyber-font mb-2" style="color: #00ff88;">⚡ Active Memento</div>
        <div class="text-xs mono-font" style="color: #99ccff;">content: ${state.activeMemento.content}</div>
        <div class="text-xs mono-font" style="color: #999;">time: ${state.activeMemento.timestamp}</div>
      </div>
    `
  }
  
  if (state.retrieved) {
    html += `
      <div class="memory-box" style="border-color: #ff006e; background: rgba(255, 0, 110, 0.1);">
        <div class="text-xs font-bold cyber-font mb-2" style="color: #ff006e;">📤 Retrieved</div>
        <div class="text-xs mono-font" style="color: #99ccff;">content: ${state.retrieved.content}</div>
        <div class="text-xs mono-font" style="color: #999;">time: ${state.retrieved.timestamp}</div>
      </div>
    `
  }
  
  container.innerHTML = html
}

function showCompletionModal(): void {
  // Create modal overlay
  const modalOverlay = document.createElement('div')
  modalOverlay.id = 'completion-modal'
  modalOverlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    animation: fadeIn 0.5s ease-out;
  `

  modalOverlay.innerHTML = `
    <style>
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes scaleIn {
        from { transform: scale(0.8); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }
      @keyframes floatUp {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
      .completion-content {
        animation: scaleIn 0.5s ease-out;
      }
      .float-icon {
        animation: floatUp 3s ease-in-out infinite;
      }
    </style>
    <div class="completion-content max-w-2xl w-full mx-4 p-8 rounded-lg" style="background: linear-gradient(135deg, rgba(0, 245, 255, 0.1), rgba(179, 0, 255, 0.1)); border: 3px solid #00f5ff; box-shadow: 0 0 50px rgba(0, 245, 255, 0.5);">
      <div class="text-center">
        <div class="float-icon text-6xl mb-6">🎉</div>
        <h2 class="text-4xl font-bold cyber-font mb-4" style="color: #00f5ff; letter-spacing: 3px;">
          ASSESSMENT_COMPLETE
        </h2>
        <div class="mb-6">
          <p class="text-xl mono-font mb-2" style="color: #00ff88;">
            ✅ Memento Pattern Mastered!
          </p>
          <p class="text-sm mono-font" style="color: #cccccc;">
            You have successfully completed the final assessment and demonstrated your understanding of the Memento design pattern.
          </p>
        </div>
        
        <div class="p-6 rounded mb-6" style="background: rgba(0, 0, 0, 0.4); border: 2px solid #b300ff;">
          <h3 class="text-lg font-bold cyber-font mb-4" style="color: #b300ff;">
            🏆 ACHIEVEMENT_UNLOCKED
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <div class="text-3xl mb-2">📦</div>
              <p class="text-xs mono-font" style="color: #00f5ff;">Memento Class</p>
            </div>
            <div>
              <div class="text-3xl mb-2">✍️</div>
              <p class="text-xs mono-font" style="color: #00f5ff;">Originator Class</p>
            </div>
            <div>
              <div class="text-3xl mb-2">📚</div>
              <p class="text-xs mono-font" style="color: #00f5ff;">Caretaker Class</p>
            </div>
          </div>
        </div>

        <div class="flex gap-4 justify-center">
          <button 
            id="return-to-dashboard-btn"
            class="px-8 py-4 rounded cyber-font font-bold text-lg"
            style="background: linear-gradient(135deg, #00f5ff, #b300ff); color: #ffffff; border: 2px solid #00f5ff; cursor: pointer; transition: all 0.3s ease;"
            onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 0 30px rgba(0, 245, 255, 0.8)'"
            onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='none'"
          >
            RETURN TO DASHBOARD &gt;&gt;
          </button>
        </div>

        <p class="text-xs mono-font mt-6" style="color: #666;">
          Continue exploring more design patterns and enhance your software architecture skills
        </p>
      </div>
    </div>
  `

  document.body.appendChild(modalOverlay)

  // Close modal when clicking outside
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.remove()
    }
  })

  // Close modal and navigate to dashboard
  const returnBtn = document.getElementById('return-to-dashboard-btn')
  if (returnBtn) {
    returnBtn.addEventListener('click', () => {
      modalOverlay.remove()
      window.app.router.navigate('/dashboard')
    })
  }
}
