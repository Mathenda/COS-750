import { renderNavbar } from '../../components/navbar'

export function renderContentPage(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
  // Check if a module is specified in the URL
  const urlParams = new URLSearchParams(window.location.search)
  const moduleParam = urlParams.get('module')
  
  if (moduleParam) {
    const moduleNumber = parseInt(moduleParam, 10)
    if (moduleNumber >= 1 && moduleNumber <= 3) {
      renderModuleView(moduleNumber)
      return
    }
  }
  
  app.innerHTML = `
    <div class="min-h-screen relative" style="position: relative; z-index: 2;">
      <!-- Navigation -->
      ${renderNavbar('content')}

      <div class="max-w-6xl mx-auto px-4 py-12">
        <!-- Header -->
        <div class="text-center mb-12 relative">
          <div class="inline-flex items-center gap-2 mb-6 px-6 py-3 rounded-full" style="background: rgba(255, 221, 0, 0.1); border: 1px solid #ffdd00; box-shadow: 0 0 20px rgba(255, 221, 0, 0.3);">
            <div style="width: 10px; height: 10px; border-radius: 50%; background: #ffdd00; box-shadow: 0 0 10px #ffdd00; animation: pulse 2s infinite;"></div>
            <span class="mono-font text-sm" style="color: #ffdd00; letter-spacing: 2px;">CONTENT_MODE: ACTIVE</span>
          </div>
          
          <h1 class="text-4xl md:text-5xl font-bold mb-4 cyber-font" style="color: #00f5ff; text-shadow: 0 0 30px #00f5ff; letter-spacing: 4px; font-family: 'Orbitron', monospace;">
            MEMENTO PATTERN
            <span style="display: block; margin-top: 10px; color: #ffdd00; text-shadow: 0 0 30px #ffdd00;">LEARNING MODULES</span>
          </h1>
          
          <p class="text-lg mono-font mb-6" style="color: #cccccc; text-shadow: 0 0 5px rgba(0, 245, 255, 0.3);">
            Master the Memento pattern through structured modules, each ending with a quiz
          </p>
          
          <div style="height: 2px; width: 200px; background: linear-gradient(90deg, transparent, #ffdd00, transparent); margin: 0 auto;"></div>
        </div>

        <!-- Learning Modules -->
        <div class="space-y-8">
          <!-- Module 1: Pattern Fundamentals -->
          <div class="rounded-lg p-8 cyber-corner relative data-stream" style="background: linear-gradient(135deg, rgba(0, 245, 255, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #00f5ff; border-left: 6px solid #00f5ff; box-shadow: 0 0 30px rgba(0, 245, 255, 0.3), inset 0 0 30px rgba(0, 245, 255, 0.05);">
            <div style="position: absolute; top: -2px; right: -2px; width: 30px; height: 30px; border-top: 3px solid #00f5ff; border-right: 3px solid #00f5ff;"></div>
            <div style="position: absolute; bottom: -2px; left: -2px; width: 30px; height: 30px; border-bottom: 3px solid #ff006e; border-left: 3px solid #ff006e;"></div>
            
            <div class="flex items-center gap-4 mb-6">
              <div style="width: 60px; height: 60px; border-radius: 12px; background: rgba(0, 245, 255, 0.2); border: 2px solid #00f5ff; display: flex; align-items: center; justify-content: center; font-size: 32px;">📚</div>
              <div class="flex-1">
                <div class="flex items-center gap-3 mb-1">
                  <h2 class="text-3xl font-bold cyber-font" style="color: #00f5ff; text-shadow: 0 0 20px #00f5ff; letter-spacing: 2px;">MODULE 1</h2>
                  <span class="text-sm mono-font px-3 py-1 rounded" style="background: rgba(0, 255, 136, 0.2); color: #00ff88; border: 1px solid #00ff88;">AVAILABLE</span>
                </div>
                <h3 class="text-xl font-semibold" style="color: #ffffff;">Pattern Fundamentals</h3>
              </div>
            </div>
            
            <div class="mb-6">
              <h4 class="text-lg font-semibold mb-3" style="color: #00f5ff;">What You'll Learn</h4>
              <ul class="space-y-2 mono-font" style="color: #cccccc;">
                <li class="flex items-start gap-3">
                  <span style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff; font-size: 16px;">▸</span>
                  <span>What is the Memento pattern and its purpose in software design</span>
                </li>
                <li class="flex items-start gap-3">
                  <span style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff; font-size: 16px;">▸</span>
                  <span>The three key roles: <span style="color: #00ff88;">Originator</span>, <span style="color: #ff006e;">Memento</span>, and <span style="color: #b300ff;">Caretaker</span></span>
                </li>
                <li class="flex items-start gap-3">
                  <span style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff; font-size: 16px;">▸</span>
                  <span>When to use the Memento pattern in your applications</span>
                </li>
                <li class="flex items-start gap-3">
                  <span style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff; font-size: 16px;">▸</span>
                  <span>Benefits and trade-offs of the pattern</span>
                </li>
              </ul>
            </div>

            <div class="bg-gray-700/30 rounded-lg p-4 mb-6">
              <details>
                <summary class="text-white font-semibold cursor-pointer hover:text-cyan-300 mb-3">📖 Content Preview</summary>
                <div class="mt-3 space-y-4 text-sm" style="color: #99ccff;">
                  <p class="leading-relaxed">
                    The <span style="color: #00ff88; font-weight: bold;">Memento pattern</span> is a behavioral design pattern that lets you save and restore 
                    the previous state of an object without revealing the details of its implementation. 
                    This pattern is particularly useful when you need to implement undo/redo functionality, 
                    checkpoints, or transaction rollback mechanisms.
                  </p>
                  <p class="leading-relaxed">
                    The pattern involves three main components working together to maintain encapsulation 
                    while providing state management capabilities...
                  </p>
                </div>
              </details>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="text-sm mono-font" style="color: #666;">DURATION:</span>
                <span class="text-sm mono-font" style="color: #00f5ff;">~15 minutes</span>
              </div>
              <button 
                class="holo-button cyber-font"
                style="background: linear-gradient(135deg, rgba(0, 245, 255, 0.2), rgba(0, 245, 255, 0.1)); color: #00f5ff; border: 2px solid #00f5ff; padding: 12px 28px; font-size: 14px; letter-spacing: 2px; box-shadow: 0 0 20px rgba(0, 245, 255, 0.4);"
                onmouseover="this.style.boxShadow='0 0 40px rgba(0, 245, 255, 0.7)'; this.style.transform='translateY(-2px)'"
                onmouseout="this.style.boxShadow='0 0 20px rgba(0, 245, 255, 0.4)'; this.style.transform='translateY(0)'"
                onclick="startModule(1)"
              >
                START_MODULE &gt;
              </button>
            </div>
          </div>

          <!-- Module 2: Code Implementation -->
          <div class="rounded-lg p-8 cyber-corner relative data-stream" style="background: linear-gradient(135deg, rgba(179, 0, 255, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #b300ff; border-left: 6px solid #b300ff; box-shadow: 0 0 30px rgba(179, 0, 255, 0.3), inset 0 0 30px rgba(179, 0, 255, 0.05);">
            <div style="position: absolute; top: -2px; right: -2px; width: 30px; height: 30px; border-top: 3px solid #b300ff; border-right: 3px solid #b300ff;"></div>
            <div style="position: absolute; bottom: -2px; left: -2px; width: 30px; height: 30px; border-bottom: 3px solid #ff006e; border-left: 3px solid #ff006e;"></div>
            
            <div class="flex items-center gap-4 mb-6">
              <div style="width: 60px; height: 60px; border-radius: 12px; background: rgba(179, 0, 255, 0.2); border: 2px solid #b300ff; display: flex; align-items: center; justify-content: center; font-size: 32px;">💻</div>
              <div class="flex-1">
                <div class="flex items-center gap-3 mb-1">
                  <h2 class="text-3xl font-bold cyber-font" style="color: #b300ff; text-shadow: 0 0 20px #b300ff; letter-spacing: 2px;">MODULE 2</h2>
                  <span class="text-sm mono-font px-3 py-1 rounded" style="background: rgba(0, 255, 136, 0.2); color: #00ff88; border: 1px solid #00ff88;">AVAILABLE</span>
                </div>
                <h3 class="text-xl font-semibold" style="color: #ffffff;">Code Structure & Implementation</h3>
              </div>
            </div>
            
            <div class="mb-6">
              <h4 class="text-lg font-semibold mb-3" style="color: #b300ff;">What You'll Learn</h4>
              <ul class="space-y-2 mono-font" style="color: #cccccc;">
                <li class="flex items-start gap-3">
                  <span style="color: #b300ff; text-shadow: 0 0 10px #b300ff; font-size: 16px;">▸</span>
                  <span>Implementing the Originator class with state management</span>
                </li>
                <li class="flex items-start gap-3">
                  <span style="color: #b300ff; text-shadow: 0 0 10px #b300ff; font-size: 16px;">▸</span>
                  <span>Creating Memento objects with proper encapsulation</span>
                </li>
                <li class="flex items-start gap-3">
                  <span style="color: #b300ff; text-shadow: 0 0 10px #b300ff; font-size: 16px;">▸</span>
                  <span>Building a Caretaker to manage memento history</span>
                </li>
                <li class="flex items-start gap-3">
                  <span style="color: #b300ff; text-shadow: 0 0 10px #b300ff; font-size: 16px;">▸</span>
                  <span>TypeScript implementation patterns and best practices</span>
                </li>
              </ul>
            </div>

            <div class="bg-gray-700/30 rounded-lg p-4 mb-6">
              <details>
                <summary class="text-white font-semibold cursor-pointer hover:text-purple-300 mb-3">📖 Content Preview</summary>
                <div class="mt-3 space-y-4 text-sm" style="color: #99ccff;">
                  <p class="leading-relaxed">
                    This module contains hands-on coding exercises and implementation challenges to build your own Memento pattern implementation.
                  </p>
                </div>
              </details>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="text-sm mono-font" style="color: #666;">DURATION:</span>
                <span class="text-sm mono-font" style="color: #b300ff;">~25 minutes</span>
              </div>
              <button 
                class="holo-button cyber-font"
                style="background: linear-gradient(135deg, rgba(179, 0, 255, 0.2), rgba(179, 0, 255, 0.1)); color: #b300ff; border: 2px solid #b300ff; padding: 12px 28px; font-size: 14px; letter-spacing: 2px; box-shadow: 0 0 20px rgba(179, 0, 255, 0.4);"
                onmouseover="this.style.boxShadow='0 0 40px rgba(179, 0, 255, 0.7)'; this.style.transform='translateY(-2px)'"
                onmouseout="this.style.boxShadow='0 0 20px rgba(179, 0, 255, 0.4)'; this.style.transform='translateY(0)'"
                onclick="startModule(2)"
              >
                START_MODULE &gt;
              </button>
            </div>
          </div>

          <!-- Module 3: Real-World Applications -->
          <div class="rounded-lg p-8 cyber-corner relative data-stream" style="background: linear-gradient(135deg, rgba(255, 221, 0, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #ffdd00; border-left: 6px solid #ffdd00; box-shadow: 0 0 30px rgba(255, 221, 0, 0.3), inset 0 0 30px rgba(255, 221, 0, 0.05);">
            <div style="position: absolute; top: -2px; right: -2px; width: 30px; height: 30px; border-top: 3px solid #ffdd00; border-right: 3px solid #ffdd00;"></div>
            <div style="position: absolute; bottom: -2px; left: -2px; width: 30px; height: 30px; border-bottom: 3px solid #ff006e; border-left: 3px solid #ff006e;"></div>
            
            <div class="flex items-center gap-4 mb-6">
              <div style="width: 60px; height: 60px; border-radius: 12px; background: rgba(255, 221, 0, 0.2); border: 2px solid #ffdd00; display: flex; align-items: center; justify-content: center; font-size: 32px;">🎯</div>
              <div class="flex-1">
                <div class="flex items-center gap-3 mb-1">
                  <h2 class="text-3xl font-bold cyber-font" style="color: #ffdd00; text-shadow: 0 0 20px #ffdd00; letter-spacing: 2px;">MODULE 3</h2>
                  <span class="text-sm mono-font px-3 py-1 rounded" style="background: rgba(0, 255, 136, 0.2); color: #00ff88; border: 1px solid #00ff88;">AVAILABLE</span>
                </div>
                <h3 class="text-xl font-semibold" style="color: #ffffff;">Real-World Use Cases</h3>
              </div>
            </div>
            
            <div class="mb-6">
              <h4 class="text-lg font-semibold mb-3" style="color: #ffdd00;">What You'll Learn</h4>
              <ul class="space-y-2 mono-font" style="color: #cccccc;">
                <li class="flex items-start gap-3">
                  <span style="color: #ffdd00; text-shadow: 0 0 10px #ffdd00; font-size: 16px;">▸</span>
                  <span>Undo/Redo systems in text editors and design tools</span>
                </li>
                <li class="flex items-start gap-3">
                  <span style="color: #ffdd00; text-shadow: 0 0 10px #ffdd00; font-size: 16px;">▸</span>
                  <span>Save/Load game states in video game development</span>
                </li>
                <li class="flex items-start gap-3">
                  <span style="color: #ffdd00; text-shadow: 0 0 10px #ffdd00; font-size: 16px;">▸</span>
                  <span>Database transaction rollback mechanisms</span>
                </li>
                <li class="flex items-start gap-3">
                  <span style="color: #ffdd00; text-shadow: 0 0 10px #ffdd00; font-size: 16px;">▸</span>
                  <span>Form state management in web applications</span>
                </li>
              </ul>
            </div>

            <div class="bg-gray-700/30 rounded-lg p-4 mb-6">
              <details>
                <summary class="text-white font-semibold cursor-pointer hover:text-yellow-300 mb-3">📖 Content Preview</summary>
                <div class="mt-3 space-y-4 text-sm" style="color: #99ccff;">
                  <p class="leading-relaxed">
                    This module features real-world case studies and practical implementation scenarios showing how the Memento pattern is used in production systems.
                  </p>
                </div>
              </details>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="text-sm mono-font" style="color: #666;">DURATION:</span>
                <span class="text-sm mono-font" style="color: #ffdd00;">~20 minutes</span>
              </div>
              <button 
                class="holo-button cyber-font"
                style="background: linear-gradient(135deg, rgba(255, 221, 0, 0.2), rgba(255, 221, 0, 0.1)); color: #ffdd00; border: 2px solid #ffdd00; padding: 12px 28px; font-size: 14px; letter-spacing: 2px; box-shadow: 0 0 20px rgba(255, 221, 0, 0.4);"
                onmouseover="this.style.boxShadow='0 0 40px rgba(255, 221, 0, 0.7)'; this.style.transform='translateY(-2px)'"
                onmouseout="this.style.boxShadow='0 0 20px rgba(255, 221, 0, 0.4)'; this.style.transform='translateY(0)'"
                onclick="startModule(3)"
              >
                START_MODULE &gt;
              </button>
            </div>
          </div>
        </div>

        <!-- Progress Indicator -->
        <div class="mt-12 rounded-lg p-6 cyber-corner relative" style="background: linear-gradient(135deg, rgba(0, 255, 136, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #00ff88; box-shadow: 0 0 30px rgba(0, 255, 136, 0.3);">
          <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid #00ff88; border-left: 2px solid #00ff88;"></div>
          <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid #00ff88; border-right: 2px solid #00ff88;"></div>
          
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-xl font-bold cyber-font" style="color: #00ff88; letter-spacing: 2px;">OVERALL_PROGRESS</h3>
            <span class="text-2xl font-bold cyber-font" style="color: #00ff88; text-shadow: 0 0 15px #00ff88;">0%</span>
          </div>
          <div style="height: 12px; background: rgba(0, 255, 136, 0.2); border-radius: 6px; overflow: hidden;">
            <div style="width: 0%; height: 100%; background: linear-gradient(90deg, #00ff88, #00f5ff); box-shadow: 0 0 15px #00ff88;"></div>
          </div>
          <p class="text-sm mono-font mt-3" style="color: #99ccff;">Complete all modules and quizzes to master the Memento pattern</p>
        </div>
      </div>
    </div>
  `

  // Initialize functionality
  initializeContentPage()
}

function initializeContentPage(): void {
  ;(window as any).startModule = (moduleNumber: number) => {
    renderModuleView(moduleNumber)
  }

  ;(window as any).toggleTask = (taskId: string) => {
    const taskContent = document.getElementById(`task-content-${taskId}`)
    const taskHeader = document.getElementById(`task-header-${taskId}`)
    
    if (taskContent && taskHeader) {
      const isOpen = taskContent.style.maxHeight && taskContent.style.maxHeight !== '0px'
      
      if (isOpen) {
        taskContent.style.maxHeight = '0px'
        taskContent.style.opacity = '0'
        taskHeader.querySelector('.task-arrow')!.textContent = '▸'
      } else {
        // Set a large max-height for the quiz task to accommodate results
        const maxHeight = taskId === 'task-1-7' ? '5000px' : taskContent.scrollHeight + 'px'
        taskContent.style.maxHeight = maxHeight
        taskContent.style.opacity = '1'
        taskHeader.querySelector('.task-arrow')!.textContent = '▾'
      }
    }
  }

  ;(window as any).completeTask = (taskId: string) => {
    const completeBtn = document.getElementById(`complete-btn-${taskId}`)
    const taskHeader = document.getElementById(`task-header-${taskId}`)
    const taskElement = document.getElementById(`task-${taskId}`)
    
    if (completeBtn && taskHeader && taskElement) {
      const isCompleted = taskElement.getAttribute('data-completed') === 'true'
      
      if (isCompleted) {
        // Mark as incomplete
        taskElement.setAttribute('data-completed', 'false')
        taskHeader.style.borderLeft = '4px solid #00f5ff'
        taskHeader.style.background = 'rgba(0, 245, 255, 0.05)'
        completeBtn.innerHTML = 'MARK_COMPLETE'
        completeBtn.style.background = 'linear-gradient(135deg, rgba(0, 245, 255, 0.2), rgba(0, 245, 255, 0.1))'
        completeBtn.style.color = '#00f5ff'
        completeBtn.style.borderColor = '#00f5ff'
        completeBtn.style.boxShadow = '0 0 20px rgba(0, 245, 255, 0.4)'
      } else {
        // Mark as complete
        taskElement.setAttribute('data-completed', 'true')
        taskHeader.style.borderLeft = '4px solid #00ff88'
        taskHeader.style.background = 'rgba(0, 255, 136, 0.1)'
        completeBtn.innerHTML = '✓ COMPLETED'
        completeBtn.style.background = 'linear-gradient(135deg, rgba(0, 255, 136, 0.2), rgba(0, 255, 136, 0.1))'
        completeBtn.style.color = '#00ff88'
        completeBtn.style.borderColor = '#00ff88'
        completeBtn.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.4)'
      }
      
      updateModuleProgress()
    }
  }

  ;(window as any).backToModules = () => {
    renderContentPage()
  }

  ;(window as any).toggleHint = (hintId: string) => {
    const hint = document.getElementById(hintId)
    const toggle = document.getElementById(`toggle-${hintId}`)
    
    if (hint && toggle) {
      const isHidden = hint.style.display === 'none' || hint.style.display === ''
      
      if (isHidden) {
        hint.style.display = 'block'
        toggle.textContent = '▾'
      } else {
        hint.style.display = 'none'
        toggle.textContent = '▸'
      }
    }
  }

  ;(window as any).selectAnswer = (questionId: string, answer: string) => {
    // Remove previous selection
    const options = document.querySelectorAll(`[data-question="${questionId}"]`)
    options.forEach(opt => {
      opt.classList.remove('selected')
      ;(opt as HTMLElement).style.background = 'rgba(0, 245, 255, 0.05)'
      ;(opt as HTMLElement).style.borderColor = '#00f5ff'
    })
    
    // Select new answer
    const selectedOption = document.querySelector(`[data-question="${questionId}"][data-answer="${answer}"]`)
    if (selectedOption) {
      selectedOption.classList.add('selected')
      ;(selectedOption as HTMLElement).style.background = 'rgba(0, 245, 255, 0.2)'
      ;(selectedOption as HTMLElement).style.borderColor = '#00f5ff'
      ;(selectedOption as HTMLElement).style.boxShadow = '0 0 15px rgba(0, 245, 255, 0.4)'
    }
    
    // Store answer
    if (!(window as any).quizAnswers) {
      ;(window as any).quizAnswers = {}
    }
    ;(window as any).quizAnswers[questionId] = answer
  }

  ;(window as any).submitQuiz = () => {
    const answers = (window as any).quizAnswers || {}
    
    // Correct answers
    const correctAnswers = {
      'q1': 'c',
      'q2': 'b',
      'q3': 'a',
      'fill1': 'memento',
      'fill2': 'caretaker',
      'code1': 'creatememento',
      'code2': 'save'
    }
    
    let score = 0
    let total = Object.keys(correctAnswers).length
    
    // Grade all questions
    Object.keys(correctAnswers).forEach(qId => {
      const userAnswer = answers[qId]?.toLowerCase().trim().replace(/\s+/g, '')
      const correctAnswer = correctAnswers[qId as keyof typeof correctAnswers].toLowerCase().replace(/\s+/g, '')
      
      if (userAnswer === correctAnswer) {
        score++
        // Highlight correct
        const element = document.getElementById(`question-${qId}`)
        if (element) {
          element.style.borderLeft = '4px solid #00ff88'
          element.style.background = 'rgba(0, 255, 136, 0.1)'
        }
      } else {
        // Highlight incorrect
        const element = document.getElementById(`question-${qId}`)
        if (element) {
          element.style.borderLeft = '4px solid #ff006e'
          element.style.background = 'rgba(255, 0, 110, 0.1)'
        }
      }
    })
    
    const percentage = Math.round((score / total) * 100)
    const passed = percentage === 100
    
    // Show results
    const resultsDiv = document.getElementById('quiz-results')
    if (resultsDiv) {
      resultsDiv.style.display = 'block'
      resultsDiv.innerHTML = `
        <div class="p-6 rounded-lg cyber-corner" style="background: ${passed ? 'rgba(0, 255, 136, 0.1)' : 'rgba(255, 0, 110, 0.1)'}; border: 2px solid ${passed ? '#00ff88' : '#ff006e'};">
          <h3 class="text-2xl font-bold cyber-font mb-4" style="color: ${passed ? '#00ff88' : '#ff006e'}; text-shadow: 0 0 15px ${passed ? '#00ff88' : '#ff006e'};">
            ${passed ? '✓ QUIZ_PASSED' : '✗ QUIZ_FAILED'}
          </h3>
          <div class="text-xl mono-font mb-4" style="color: #cccccc;">
            Score: <span style="color: ${passed ? '#00ff88' : '#ff006e'}; font-weight: bold;">${score}/${total}</span> (${percentage}%)
          </div>
          <p class="text-sm mono-font" style="color: #999;">
            ${passed ? 'Perfect score! You have mastered the Memento pattern fundamentals.' : 'Review the material and try again. You need 100% to pass.'}
          </p>
        </div>
      `
      
      // Auto-complete the quiz task if passed
      if (passed) {
        setTimeout(() => {
          ;(window as any).completeTask('task-1-7')
        }, 500)
      }
      
      // Expand the task content to show results
      const taskContent = document.getElementById('task-content-task-1-7')
      if (taskContent) {
        taskContent.style.maxHeight = '5000px'
      }
    }
  }

  ;(window as any).checkFillBlank = (inputId: string) => {
    const input = document.getElementById(inputId) as HTMLInputElement
    if (input) {
      if (!(window as any).quizAnswers) {
        ;(window as any).quizAnswers = {}
      }
      ;(window as any).quizAnswers[inputId] = input.value
    }
  }

  ;(window as any).checkCode = (inputId: string) => {
    const input = document.getElementById(inputId) as HTMLInputElement
    if (input) {
      if (!(window as any).quizAnswers) {
        ;(window as any).quizAnswers = {}
      }
      ;(window as any).quizAnswers[inputId] = input.value
    }
  }
}

function updateModuleProgress(): void {
  const tasks = document.querySelectorAll<HTMLElement>('[data-completed]')
  const completed = Array.from(tasks).filter(task => task.getAttribute('data-completed') === 'true').length
  const total = tasks.length
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0
  
  const progressBar = document.getElementById('module-progress-bar')
  const progressText = document.getElementById('module-progress-text')
  
  if (progressBar && progressText) {
    progressBar.style.width = `${percentage}%`
    progressText.textContent = `${percentage}%`
  }
  
  // Show completion animation when module is 100% complete
  if (percentage === 100) {
    showModuleCompletionAnimation()
  }
}

function showModuleCompletionAnimation(): void {
  // Create overlay
  const overlay = document.createElement('div')
  overlay.id = 'completion-overlay'
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: fadeIn 0.3s ease-in;
  `
  
  overlay.innerHTML = `
    <div style="text-align: center; animation: scaleIn 0.5s ease-out;">
      <!-- Success Icon -->
      <div style="
        width: 150px;
        height: 150px;
        margin: 0 auto 30px;
        border-radius: 50%;
        background: linear-gradient(135deg, #00ff88, #00f5ff);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 80px;
        animation: pulse 1.5s infinite, rotate 2s linear infinite;
        box-shadow: 0 0 60px rgba(0, 255, 136, 0.8);
      ">
        ✓
      </div>
      
      <!-- Success Message -->
      <h2 class="cyber-font" style="
        color: #00ff88;
        font-size: 48px;
        letter-spacing: 4px;
        margin-bottom: 20px;
        text-shadow: 0 0 30px #00ff88;
        animation: glitch 2s infinite;
      ">
        MODULE_COMPLETE
      </h2>
      
      <p class="mono-font" style="
        color: #00f5ff;
        font-size: 20px;
        margin-bottom: 40px;
        letter-spacing: 2px;
      ">
        All tasks successfully completed!
      </p>
      
      <!-- Stats -->
      <div style="
        display: flex;
        gap: 40px;
        justify-content: center;
        margin-bottom: 40px;
      ">
        <div>
          <div class="cyber-font" style="color: #ffdd00; font-size: 36px; text-shadow: 0 0 20px #ffdd00;">100%</div>
          <div class="mono-font" style="color: #999; font-size: 14px;">COMPLETION</div>
        </div>
        <div style="width: 2px; background: linear-gradient(180deg, transparent, #00f5ff, transparent);"></div>
        <div>
          <div class="cyber-font" style="color: #ff006e; font-size: 36px; text-shadow: 0 0 20px #ff006e;">⭐</div>
          <div class="mono-font" style="color: #999; font-size: 14px;">ACHIEVEMENT</div>
        </div>
      </div>
      
      <!-- Continue Button -->
      <button
        onclick="document.getElementById('completion-overlay').remove()"
        class="holo-button cyber-font"
        style="
          background: linear-gradient(135deg, rgba(0, 245, 255, 0.2), rgba(0, 245, 255, 0.1));
          color: #00f5ff;
          border: 2px solid #00f5ff;
          padding: 16px 48px;
          font-size: 18px;
          letter-spacing: 3px;
          box-shadow: 0 0 30px rgba(0, 245, 255, 0.5);
          cursor: pointer;
          transition: all 0.3s;
        "
        onmouseover="this.style.boxShadow='0 0 50px rgba(0, 245, 255, 0.8)'; this.style.transform='scale(1.05)'"
        onmouseout="this.style.boxShadow='0 0 30px rgba(0, 245, 255, 0.5)'; this.style.transform='scale(1)'"
      >
        CONTINUE &gt;&gt;
      </button>
    </div>
    
    <style>
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes scaleIn {
        from { transform: scale(0.8); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }
      
      @keyframes rotate {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      
      @keyframes glitch {
        0%, 90%, 100% { text-shadow: 0 0 30px #00ff88; }
        92% { text-shadow: 2px 0 30px #00ff88, -2px 0 30px #ff006e; }
        94% { text-shadow: -2px 0 30px #00ff88, 2px 0 30px #00f5ff; }
      }
    </style>
  `
  
  document.body.appendChild(overlay)
}

function renderModuleView(moduleNumber: number): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
  const moduleData = {
    1: {
      title: 'Pattern Fundamentals',
      color: '#00f5ff',
      rgba: 'rgba(0, 245, 255, 0.3)',
      icon: '📚',
      videoPlaceholder: 'Introduction to Memento Pattern'
    },
    2: {
      title: 'Code Structure & Implementation',
      color: '#b300ff',
      rgba: 'rgba(179, 0, 255, 0.3)',
      icon: '💻',
      videoPlaceholder: 'Implementing the Pattern'
    },
    3: {
      title: 'Real-World Use Cases',
      color: '#ffdd00',
      rgba: 'rgba(255, 221, 0, 0.3)',
      icon: '🎯',
      videoPlaceholder: 'Pattern Applications'
    }
  }
  
  const module = moduleData[moduleNumber as keyof typeof moduleData]
  
  app.innerHTML = `
    <div class="min-h-screen relative" style="position: relative; z-index: 2;">
      <!-- Navigation -->
      ${renderNavbar('content')}

      <div class="max-w-7xl mx-auto px-4 py-8">
        <!-- Back Button -->
        <button 
          onclick="backToModules()"
          class="mb-6 flex items-center gap-2 mono-font text-sm hover:translate-x-[-4px] transition-transform"
          style="color: ${module.color};"
        >
          <span style="font-size: 18px;">←</span>
          <span>BACK_TO_MODULES</span>
        </button>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Main Content Area (Left 2/3) -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Module Header -->
            <div class="rounded-lg p-6 cyber-corner relative" style="background: linear-gradient(135deg, ${module.rgba}, rgba(10, 14, 39, 0.9)); border: 2px solid ${module.color}; box-shadow: 0 0 30px ${module.rgba};">
              <div class="flex items-center gap-4">
                <div style="width: 50px; height: 50px; border-radius: 10px; background: ${module.rgba}; border: 2px solid ${module.color}; display: flex; align-items: center; justify-content: center; font-size: 28px;">${module.icon}</div>
                <div>
                  <div class="text-sm mono-font mb-1" style="color: ${module.color};">MODULE ${moduleNumber}</div>
                  <h1 class="text-2xl font-bold cyber-font" style="color: #ffffff; letter-spacing: 1px;">${module.title}</h1>
                </div>
              </div>
            </div>

            <!-- Video Component -->
            <div class="rounded-lg overflow-hidden" style="background: rgba(10, 14, 39, 0.9); border: 2px solid ${module.color}; box-shadow: 0 0 20px ${module.rgba};">
              <div class="aspect-video bg-gray-900 flex items-center justify-center relative" style="background: linear-gradient(135deg, rgba(0, 0, 0, 0.8), rgba(10, 14, 39, 0.9));">
                <div class="text-center">
                  <div style="font-size: 64px; margin-bottom: 16px; opacity: 0.3;">▶</div>
                  <div class="text-xl font-bold cyber-font mb-2" style="color: ${module.color}; text-shadow: 0 0 10px ${module.color};">VIDEO_PLACEHOLDER</div>
                  <div class="text-sm mono-font" style="color: #666;">${module.videoPlaceholder}</div>
                  <div class="text-xs mono-font mt-4" style="color: #666;">// YouTube or Google Drive video will be embedded here</div>
                </div>
              </div>
              <div class="p-4 border-t" style="border-color: ${module.color};">
                <div class="flex items-center justify-between">
                  <div class="text-sm mono-font" style="color: #cccccc;">Video Tutorial</div>
                  <div class="text-xs mono-font" style="color: #666;">Duration: ~10 min</div>
                </div>
              </div>
            </div>

            <!-- Tasks Section -->
            <div class="space-y-4">
              ${renderTasks(moduleNumber, module.color)}
            </div>
          </div>

          <!-- Progress Sidebar (Right 1/3) -->
          <div class="lg:col-span-1">
            <div class="sticky top-6 space-y-6">
              <!-- Progress Card -->
              <div class="rounded-lg p-6 cyber-corner relative" style="background: linear-gradient(135deg, rgba(0, 255, 136, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #00ff88; box-shadow: 0 0 30px rgba(0, 255, 136, 0.3);">
                <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid #00ff88; border-left: 2px solid #00ff88;"></div>
                <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid #00ff88; border-right: 2px solid #00ff88;"></div>
                
                <h3 class="text-lg font-bold cyber-font mb-4" style="color: #00ff88; letter-spacing: 2px;">PROGRESS</h3>
                
                <div class="mb-4">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-sm mono-font" style="color: #cccccc;">Tasks Completed</span>
                    <span id="module-progress-text" class="text-xl font-bold cyber-font" style="color: #00ff88; text-shadow: 0 0 10px #00ff88;">0%</span>
                  </div>
                  <div style="height: 10px; background: rgba(0, 255, 136, 0.2); border-radius: 5px; overflow: hidden;">
                    <div id="module-progress-bar" style="width: 0%; height: 100%; background: linear-gradient(90deg, #00ff88, #00f5ff); box-shadow: 0 0 10px #00ff88; transition: width 0.3s;"></div>
                  </div>
                </div>

                <div class="space-y-2 text-sm mono-font" style="color: #99ccff;">
                  <div class="flex items-center justify-between">
                    <span>Quiz:</span>
                  </div>
                  <p class="text-xs" style="color: #666;">Complete all tasks then take the quiz</p>
                </div>
              </div>

              <!-- Module Info -->
              <div class="rounded-lg p-6" style="background: rgba(10, 14, 39, 0.9); border: 2px solid ${module.color}; box-shadow: 0 0 20px ${module.rgba};">
                <h3 class="text-lg font-bold cyber-font mb-4" style="color: ${module.color}; letter-spacing: 2px;">INFO</h3>
                
                <div class="space-y-3 text-sm mono-font" style="color: #cccccc;">
                  <div class="flex items-start gap-3">
                    <span style="color: ${module.color};">⏱</span>
                    <div>
                      <div class="font-semibold" style="color: #ffffff;">Duration</div>
                      <div style="color: #999;">~15-20 minutes</div>
                    </div>
                  </div>
                  
                  <div class="flex items-start gap-3">
                    <span style="color: ${module.color};">📝</span>
                    <div>
                      <div class="font-semibold" style="color: #ffffff;">Tasks</div>
                      <div style="color: #999;">6 learning objectives</div>
                    </div>
                  </div>
                  
                  <div class="flex items-start gap-3">
                    <span style="color: ${module.color};">🎯</span>
                    <div>
                      <div class="font-semibold" style="color: #ffffff;">Difficulty</div>
                      <div style="color: #999;">Beginner</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
  
  // Initialize functionality after rendering
  initializeContentPage()
  updateModuleProgress()
}

function renderTasks(moduleNumber: number, accentColor: string): string {
  const tasks = {
    1: [
      {
        id: 'task-1-1',
        title: 'Understanding the Problem',
        description: 'Learn why we need the Memento pattern and what problems it solves.',
        content: `
          <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
            The Memento pattern addresses a common problem in software development: how to save and restore 
            the state of an object without violating encapsulation. This is crucial for features like:
          </p>
          <ul class="list-disc list-inside space-y-2 text-sm mono-font ml-4" style="color: #99ccff;">
            <li>Undo/Redo functionality in editors</li>
            <li>Save/Load game states</li>
            <li>Transaction rollback in databases</li>
            <li>Form state management in web apps</li>
          </ul>
          <div class="mt-4 p-4 rounded" style="background: rgba(0, 255, 136, 0.1); border-left: 4px solid #00ff88;">
            <p class="text-sm mono-font" style="color: #00ff88;">
              <strong>Key Insight:</strong> The pattern lets you capture and externalize an object's internal 
              state so that the object can be restored to this state later, all without breaking encapsulation.
            </p>
          </div>
        `
      },
      {
        id: 'task-1-2',
        title: 'The Three Roles',
        description: 'Understand the Originator, Memento, and Caretaker components.',
        content: `
          <div class="space-y-4">
            <div class="p-4 rounded" style="background: rgba(0, 245, 255, 0.1); border: 2px solid #00f5ff;">
              <h4 class="font-bold text-sm mb-2" style="color: #00f5ff;">1. ORIGINATOR</h4>
              <p class="text-sm mono-font mb-2" style="color: #cccccc;">
                The object whose state needs to be saved. It creates mementos containing snapshots 
                of its current state and can restore itself from those mementos.
              </p>
              <div class="mt-2 p-2 rounded" style="background: rgba(0, 0, 0, 0.3);">
                <p class="text-xs mono-font" style="color: #99ccff;">Example methods:</p>
                <code class="text-xs mono-font" style="color: #00ff88;">createMemento(), restoreFromMemento()</code>
              </div>
            </div>
            
            <div class="p-4 rounded" style="background: rgba(255, 0, 110, 0.1); border: 2px solid #ff006e;">
              <h4 class="font-bold text-sm mb-2" style="color: #ff006e;">2. MEMENTO</h4>
              <p class="text-sm mono-font" style="color: #cccccc;">
                A value object that acts as a snapshot of the Originator's state. It's designed to be 
                opaque to other objects - only the Originator can read/write its contents.
              </p>
            </div>
            
            <div class="p-4 rounded" style="background: rgba(179, 0, 255, 0.1); border: 2px solid #b300ff;">
              <h4 class="font-bold text-sm mb-2" style="color: #b300ff;">3. CARETAKER</h4>
              <p class="text-sm mono-font mb-2" style="color: #cccccc;">
                Responsible for the memento's safekeeping. It never examines or operates on the 
                memento's contents - it just stores and retrieves them.
              </p>
              <div class="mt-2 p-2 rounded" style="background: rgba(0, 0, 0, 0.3);">
                <p class="text-xs mono-font" style="color: #99ccff;">Example methods:</p>
                <code class="text-xs mono-font" style="color: #00ff88;">save(), undo(), redo()</code>
              </div>
            </div>
          </div>
        `
      },
      {
        id: 'task-1-3',
        title: 'Encapsulation Principle',
        description: 'Why encapsulation is critical in the Memento pattern.',
        content: `
          <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
            The Memento pattern maintains encapsulation boundaries by ensuring that only the Originator 
            can access the internal state stored in the Memento. This is typically achieved through:
          </p>
          <div class="space-y-3">
            <div class="p-3 rounded" style="background: rgba(10, 14, 39, 0.8); border-left: 3px solid #00ff88;">
              <div class="text-sm font-bold mb-1" style="color: #00ff88;">Private Members</div>
              <p class="text-xs mono-font" style="color: #cccccc;">
                The Memento's state is private and only accessible to the Originator
              </p>
            </div>
            <div class="p-3 rounded" style="background: rgba(10, 14, 39, 0.8); border-left: 3px solid #00ff88;">
              <div class="text-sm font-bold mb-1" style="color: #00ff88;">Narrow Interface</div>
              <p class="text-xs mono-font" style="color: #cccccc;">
                The Caretaker sees only a narrow interface with no state-mutating operations
              </p>
            </div>
            <div class="p-3 rounded" style="background: rgba(10, 14, 39, 0.8); border-left: 3px solid #00ff88;">
              <div class="text-sm font-bold mb-1" style="color: #00ff88;">Wide Interface</div>
              <p class="text-xs mono-font" style="color: #cccccc;">
                The Originator has access to a wide interface that allows full state restoration
              </p>
            </div>
          </div>
        `
      },
      {
        id: 'task-1-4',
        title: 'When to Use This Pattern',
        description: 'Identify scenarios where the Memento pattern is appropriate.',
        content: `
          <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
            Consider using the Memento pattern when:
          </p>
          <div class="space-y-3 text-sm mono-font" style="color: #99ccff;">
            <div class="flex items-start gap-3">
              <span style="color: #00ff88;">✓</span>
              <span>You need to save snapshots of an object's state for later restoration</span>
            </div>
            <div class="flex items-start gap-3">
              <span style="color: #00ff88;">✓</span>
              <span>Direct access to state would expose implementation details and break encapsulation</span>
            </div>
            <div class="flex items-start gap-3">
              <span style="color: #00ff88;">✓</span>
              <span>You're implementing undo/redo functionality</span>
            </div>
            <div class="flex items-start gap-3">
              <span style="color: #00ff88;">✓</span>
              <span>You need to maintain history of state changes</span>
            </div>
          </div>
          <div class="mt-4 p-4 rounded" style="background: rgba(255, 0, 110, 0.1); border-left: 4px solid #ff006e;">
            <p class="text-sm mono-font" style="color: #ff006e;">
              <strong>Warning:</strong> Be cautious with large objects or frequent snapshots - 
              mementos can consume significant memory.
            </p>
          </div>
        `
      },
      {
        id: 'task-1-5',
        title: 'Benefits of the Pattern',
        description: 'Understand the advantages of using the Memento pattern.',
        content: `
          <div class="space-y-3">
            <div class="p-4 rounded" style="background: rgba(0, 255, 136, 0.1); border: 2px solid #00ff88;">
              <h4 class="font-bold text-sm mb-2 flex items-center gap-2" style="color: #00ff88;">
                <span>🔒</span> Preserves Encapsulation
              </h4>
              <p class="text-sm mono-font" style="color: #cccccc;">
                Unlike other approaches, Memento doesn't violate encapsulation by exposing internal state
              </p>
            </div>
            
            <div class="p-4 rounded" style="background: rgba(0, 255, 136, 0.1); border: 2px solid #00ff88;">
              <h4 class="font-bold text-sm mb-2 flex items-center gap-2" style="color: #00ff88;">
                <span>🧩</span> Simplifies Originator
              </h4>
              <p class="text-sm mono-font" style="color: #cccccc;">
                The Originator doesn't need to manage history - that responsibility is delegated to the Caretaker
              </p>
            </div>
            
            <div class="p-4 rounded" style="background: rgba(0, 255, 136, 0.1); border: 2px solid #00ff88;">
              <h4 class="font-bold text-sm mb-2 flex items-center gap-2" style="color: #00ff88;">
                <span>📦</span> Easy Serialization
              </h4>
              <p class="text-sm mono-font" style="color: #cccccc;">
                Mementos can be easily serialized for persistent storage or network transmission
              </p>
            </div>
          </div>
        `
      },
      {
        id: 'task-1-6',
        title: 'Trade-offs and Considerations',
        description: 'Learn about potential drawbacks and when to be cautious.',
        content: `
          <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
            While powerful, the Memento pattern comes with trade-offs to consider:
          </p>
          <div class="space-y-3">
            <div class="p-3 rounded" style="background: rgba(255, 221, 0, 0.1); border-left: 3px solid #ffdd00;">
              <div class="text-sm font-bold mb-1" style="color: #ffdd00;">⚠ Memory Overhead</div>
              <p class="text-xs mono-font" style="color: #cccccc;">
                Storing many mementos or large states can consume significant memory. Consider implementing 
                limits on history size or using compression.
              </p>
            </div>
            <div class="p-3 rounded" style="background: rgba(255, 221, 0, 0.1); border-left: 3px solid #ffdd00;">
              <div class="text-sm font-bold mb-1" style="color: #ffdd00;">⚠ Creation Cost</div>
              <p class="text-xs mono-font" style="color: #cccccc;">
                Creating mementos frequently can impact performance if the Originator has expensive copy operations.
              </p>
            </div>
            <div class="p-3 rounded" style="background: rgba(255, 221, 0, 0.1); border-left: 3px solid #ffdd00;">
              <div class="text-sm font-bold mb-1" style="color: #ffdd00;">⚠ Lifecycle Management</div>
              <p class="text-xs mono-font" style="color: #cccccc;">
                The Caretaker must carefully manage memento lifecycle to prevent memory leaks.
              </p>
            </div>
          </div>
          <div class="mt-4 p-4 rounded" style="background: rgba(0, 245, 255, 0.1); border-left: 4px solid #00f5ff;">
            <p class="text-sm mono-font" style="color: #00f5ff;">
              <strong>Best Practice:</strong> Implement incremental snapshots or command patterns 
              for scenarios requiring frequent state saves.
            </p>
          </div>
        `
      },
      {
        id: 'task-1-7',
        title: 'Module Quiz',
        description: 'Test your knowledge with multiple choice, fill-in-the-blank, and code completion questions.',
        content: `
          <div class="space-y-6">
            <!-- Multiple Choice Questions -->
            <div>
              <h4 class="text-lg font-bold cyber-font mb-4" style="color: #00f5ff; letter-spacing: 2px;">MULTIPLE_CHOICE</h4>
              
              <!-- Question 1 -->
              <div id="question-q1" class="mb-6 p-4 rounded" style="background: rgba(10, 14, 39, 0.6); border-left: 4px solid #00f5ff;">
                <p class="text-sm font-semibold mb-3" style="color: #cccccc;">
                  <span style="color: #00f5ff;">Q1.</span> What is the primary purpose of the Memento pattern?
                </p>
                <div class="space-y-2">
                  <div 
                    data-question="q1" 
                    data-answer="a"
                    class="p-3 rounded cursor-pointer border-2 transition-all hover:bg-opacity-20"
                    style="background: rgba(0, 245, 255, 0.05); border-color: #00f5ff;"
                    onclick="selectAnswer('q1', 'a')"
                  >
                    <span class="text-sm mono-font" style="color: #cccccc;">A) To share data between multiple objects efficiently</span>
                  </div>
                  <div 
                    data-question="q1" 
                    data-answer="b"
                    class="p-3 rounded cursor-pointer border-2 transition-all hover:bg-opacity-20"
                    style="background: rgba(0, 245, 255, 0.05); border-color: #00f5ff;"
                    onclick="selectAnswer('q1', 'b')"
                  >
                    <span class="text-sm mono-font" style="color: #cccccc;">B) To reduce coupling between objects</span>
                  </div>
                  <div 
                    data-question="q1" 
                    data-answer="c"
                    class="p-3 rounded cursor-pointer border-2 transition-all hover:bg-opacity-20"
                    style="background: rgba(0, 245, 255, 0.05); border-color: #00f5ff;"
                    onclick="selectAnswer('q1', 'c')"
                  >
                    <span class="text-sm mono-font" style="color: #cccccc;">C) To save and restore object state without breaking encapsulation</span>
                  </div>
                  <div 
                    data-question="q1" 
                    data-answer="d"
                    class="p-3 rounded cursor-pointer border-2 transition-all hover:bg-opacity-20"
                    style="background: rgba(0, 245, 255, 0.05); border-color: #00f5ff;"
                    onclick="selectAnswer('q1', 'd')"
                  >
                    <span class="text-sm mono-font" style="color: #cccccc;">D) To improve performance through caching</span>
                  </div>
                </div>
              </div>

              <!-- Question 2 -->
              <div id="question-q2" class="mb-6 p-4 rounded" style="background: rgba(10, 14, 39, 0.6); border-left: 4px solid #00f5ff;">
                <p class="text-sm font-semibold mb-3" style="color: #cccccc;">
                  <span style="color: #00f5ff;">Q2.</span> Which component is responsible for managing the history of mementos?
                </p>
                <div class="space-y-2">
                  <div 
                    data-question="q2" 
                    data-answer="a"
                    class="p-3 rounded cursor-pointer border-2 transition-all hover:bg-opacity-20"
                    style="background: rgba(0, 245, 255, 0.05); border-color: #00f5ff;"
                    onclick="selectAnswer('q2', 'a')"
                  >
                    <span class="text-sm mono-font" style="color: #cccccc;">A) Originator</span>
                  </div>
                  <div 
                    data-question="q2" 
                    data-answer="b"
                    class="p-3 rounded cursor-pointer border-2 transition-all hover:bg-opacity-20"
                    style="background: rgba(0, 245, 255, 0.05); border-color: #00f5ff;"
                    onclick="selectAnswer('q2', 'b')"
                  >
                    <span class="text-sm mono-font" style="color: #cccccc;">B) Caretaker</span>
                  </div>
                  <div 
                    data-question="q2" 
                    data-answer="c"
                    class="p-3 rounded cursor-pointer border-2 transition-all hover:bg-opacity-20"
                    style="background: rgba(0, 245, 255, 0.05); border-color: #00f5ff;"
                    onclick="selectAnswer('q2', 'c')"
                  >
                    <span class="text-sm mono-font" style="color: #cccccc;">C) Memento</span>
                  </div>
                  <div 
                    data-question="q2" 
                    data-answer="d"
                    class="p-3 rounded cursor-pointer border-2 transition-all hover:bg-opacity-20"
                    style="background: rgba(0, 245, 255, 0.05); border-color: #00f5ff;"
                    onclick="selectAnswer('q2', 'd')"
                  >
                    <span class="text-sm mono-font" style="color: #cccccc;">D) Client</span>
                  </div>
                </div>
              </div>

              <!-- Question 3 -->
              <div id="question-q3" class="mb-6 p-4 rounded" style="background: rgba(10, 14, 39, 0.6); border-left: 4px solid #00f5ff;">
                <p class="text-sm font-semibold mb-3" style="color: #cccccc;">
                  <span style="color: #00f5ff;">Q3.</span> What is a key concern when implementing the Memento pattern?
                </p>
                <div class="space-y-2">
                  <div 
                    data-question="q3" 
                    data-answer="a"
                    class="p-3 rounded cursor-pointer border-2 transition-all hover:bg-opacity-20"
                    style="background: rgba(0, 245, 255, 0.05); border-color: #00f5ff;"
                    onclick="selectAnswer('q3', 'a')"
                  >
                    <span class="text-sm mono-font" style="color: #cccccc;">A) Memory overhead from storing snapshots</span>
                  </div>
                  <div 
                    data-question="q3" 
                    data-answer="b"
                    class="p-3 rounded cursor-pointer border-2 transition-all hover:bg-opacity-20"
                    style="background: rgba(0, 245, 255, 0.05); border-color: #00f5ff;"
                    onclick="selectAnswer('q3', 'b')"
                  >
                    <span class="text-sm mono-font" style="color: #cccccc;">B) Difficulty in implementing polymorphism</span>
                  </div>
                  <div 
                    data-question="q3" 
                    data-answer="c"
                    class="p-3 rounded cursor-pointer border-2 transition-all hover:bg-opacity-20"
                    style="background: rgba(0, 245, 255, 0.05); border-color: #00f5ff;"
                    onclick="selectAnswer('q3', 'c')"
                  >
                    <span class="text-sm mono-font" style="color: #cccccc;">C) Thread safety issues</span>
                  </div>
                  <div 
                    data-question="q3" 
                    data-answer="d"
                    class="p-3 rounded cursor-pointer border-2 transition-all hover:bg-opacity-20"
                    style="background: rgba(0, 245, 255, 0.05); border-color: #00f5ff;"
                    onclick="selectAnswer('q3', 'd')"
                  >
                    <span class="text-sm mono-font" style="color: #cccccc;">D) Network latency</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Fill in the Blank -->
            <div>
              <h4 class="text-lg font-bold cyber-font mb-4" style="color: #ff006e; letter-spacing: 2px;">FILL_IN_THE_BLANK</h4>
              
              <div id="question-fill1" class="mb-4 p-4 rounded" style="background: rgba(10, 14, 39, 0.6); border-left: 4px solid #ff006e;">
                <p class="text-sm mono-font mb-3" style="color: #cccccc; line-height: 1.8;">
                  The <input 
                    id="fill1" 
                    type="text" 
                    placeholder="___________"
                    class="inline-block px-3 py-1 rounded mono-font text-sm"
                    style="background: rgba(255, 0, 110, 0.1); border: 2px solid #ff006e; color: #ffffff; width: 150px;"
                    oninput="checkFillBlank('fill1')"
                  /> object stores the internal state of the Originator and is designed to be opaque to other objects.
                </p>
              </div>

              <div id="question-fill2" class="mb-4 p-4 rounded" style="background: rgba(10, 14, 39, 0.6); border-left: 4px solid #ff006e;">
                <p class="text-sm mono-font mb-3" style="color: #cccccc; line-height: 1.8;">
                  The <input 
                    id="fill2" 
                    type="text" 
                    placeholder="___________"
                    class="inline-block px-3 py-1 rounded mono-font text-sm"
                    style="background: rgba(255, 0, 110, 0.1); border: 2px solid #ff006e; color: #ffffff; width: 150px;"
                    oninput="checkFillBlank('fill2')"
                  /> is responsible for the memento's safekeeping but never examines its contents.
                </p>
              </div>
            </div>

            <!-- Code Completion -->
            <div>
              <h4 class="text-lg font-bold cyber-font mb-4" style="color: #b300ff; letter-spacing: 2px;">CODE_COMPLETION</h4>
              
              <div id="question-code1" class="mb-4 p-4 rounded" style="background: rgba(10, 14, 39, 0.6); border-left: 4px solid #b300ff;">
                <p class="text-sm font-semibold mb-2" style="color: #cccccc;">Complete the Originator class method:</p>
                <div class="mb-3">
                  <button 
                    class="text-xs mono-font flex items-center gap-2 hover:opacity-80 transition-opacity"
                    style="color: #999; background: none; border: none; cursor: pointer; padding: 0;"
                    onclick="toggleHint('hint-code1')"
                  >
                    <span id="toggle-hint-code1" style="color: #b300ff;">▸</span>
                    <span>💡 Show Hint</span>
                  </button>
                  <p id="hint-code1" class="text-xs mono-font mt-2" style="color: #999; display: none;">
                    This method creates and returns a new memento object
                  </p>
                </div>
                <pre class="text-xs mono-font p-3 rounded" style="background: rgba(0, 0, 0, 0.4); color: #99ccff; overflow-x: auto;"><code>class StoryEngine {
private:
  GameState state;

public:
  StoryCheckpoint* <input 
    id="code1" 
    type="text" 
    placeholder="methodName"
    class="inline-block px-2 py-1 rounded mono-font text-xs"
    style="background: rgba(179, 0, 255, 0.2); border: 2px solid #b300ff; color: #ffffff; width: 180px;"
    oninput="checkCode('code1')"
  />() {
    return new StoryCheckpoint(state);
  }
};</code></pre>
              </div>

              <div id="question-code2" class="mb-4 p-4 rounded" style="background: rgba(10, 14, 39, 0.6); border-left: 4px solid #b300ff;">
                <p class="text-sm font-semibold mb-2" style="color: #cccccc;">Complete the Caretaker class method:</p>
                <div class="mb-3">
                  <button 
                    class="text-xs mono-font flex items-center gap-2 hover:opacity-80 transition-opacity"
                    style="color: #999; background: none; border: none; cursor: pointer; padding: 0;"
                    onclick="toggleHint('hint-code2')"
                  >
                    <span id="toggle-hint-code2" style="color: #b300ff;">▸</span>
                    <span>💡 Show Hint</span>
                  </button>
                  <p id="hint-code2" class="text-xs mono-font mt-2" style="color: #999; display: none;">
                    This method stores a checkpoint in the history
                  </p>
                </div>
                <pre class="text-xs mono-font p-3 rounded" style="background: rgba(0, 0, 0, 0.4); color: #99ccff; overflow-x: auto;"><code>class HistoryList {
private:
  std::vector&lt;StoryCheckpoint*&gt; mementos;

public:
  void <input 
    id="code2" 
    type="text" 
    placeholder="methodName"
    class="inline-block px-2 py-1 rounded mono-font text-xs"
    style="background: rgba(179, 0, 255, 0.2); border: 2px solid #b300ff; color: #ffffff; width: 180px;"
    oninput="checkCode('code2')"
  />(StoryCheckpoint* checkpoint) {
    mementos.push_back(checkpoint);
  }
};</code></pre>
              </div>
            </div>

            <!-- Submit Button -->
            <div class="flex justify-center">
              <button
                class="holo-button cyber-font transition-all"
                style="background: linear-gradient(135deg, rgba(255, 221, 0, 0.2), rgba(255, 221, 0, 0.1)); color: #ffdd00; border: 2px solid #ffdd00; padding: 14px 48px; font-size: 16px; letter-spacing: 2px; box-shadow: 0 0 20px rgba(255, 221, 0, 0.4);"
                onmouseover="this.style.boxShadow='0 0 40px rgba(255, 221, 0, 0.7)'; this.style.transform='translateY(-2px)'"
                onmouseout="this.style.boxShadow='0 0 20px rgba(255, 221, 0, 0.4)'; this.style.transform='translateY(0)'"
                onclick="submitQuiz()"
              >
                SUBMIT_QUIZ &gt;&gt;
              </button>
            </div>

            <!-- Results Display -->
            <div id="quiz-results" style="display: none;" class="mb-6"></div>
          </div>
        `
      }
    ]
  }
  
  const moduleTasks = tasks[moduleNumber as keyof typeof tasks] || []
  
  return moduleTasks.map((task, index) => `
    <div 
      id="task-${task.id}"
      class="rounded-lg overflow-hidden cyber-corner" 
      style="background: rgba(10, 14, 39, 0.9); border: 2px solid ${accentColor}; box-shadow: 0 0 15px ${accentColor.replace(')', ', 0.2)')};"
      data-completed="false"
    >
      <!-- Task Header -->
      <div 
        id="task-header-${task.id}"
        class="p-5 cursor-pointer hover:bg-opacity-20 transition-all"
        style="background: rgba(0, 245, 255, 0.05); border-left: 4px solid #00f5ff;"
        onclick="toggleTask('${task.id}')"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-4 flex-1">
            <div class="flex-1">
              <div class="flex items-center gap-3 mb-1">
                <span class="task-arrow text-lg" style="color: ${accentColor};">▸</span>
                <h3 class="text-lg font-bold cyber-font" style="color: #ffffff; letter-spacing: 1px;">TASK ${index + 1}</h3>
              </div>
              <div class="text-base font-semibold" style="color: ${accentColor};">${task.title}</div>
              <p class="text-sm mono-font mt-1" style="color: #999;">${task.description}</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Task Content (Collapsible) -->
      <div 
        id="task-content-${task.id}"
        class="overflow-hidden transition-all duration-300"
        style="max-height: 0; opacity: 0;"
      >
        <div class="p-6 border-t pb-8" style="border-color: ${accentColor};">
          ${task.content}
          
          <!-- Complete Button (hidden for quiz task - it auto-completes on passing) -->
          ${task.id !== 'task-1-7' ? `
          <div class="mt-6 flex justify-end">
            <button
              id="complete-btn-${task.id}"
              class="holo-button cyber-font transition-all"
              style="background: linear-gradient(135deg, rgba(0, 245, 255, 0.2), rgba(0, 245, 255, 0.1)); color: #00f5ff; border: 2px solid #00f5ff; padding: 12px 32px; font-size: 14px; letter-spacing: 2px; box-shadow: 0 0 20px rgba(0, 245, 255, 0.4);"
              onmouseover="this.style.boxShadow='0 0 40px rgba(0, 245, 255, 0.7)'; this.style.transform='translateY(-2px)'"
              onmouseout="this.style.boxShadow='0 0 20px rgba(0, 245, 255, 0.4)'; this.style.transform='translateY(0)'"
              onclick="event.stopPropagation(); completeTask('${task.id}')"
            >
              MARK_COMPLETE
            </button>
          </div>
          ` : `
          <!-- Placeholder for quiz task completion tracking -->
          <button
            id="complete-btn-${task.id}"
            style="display: none;"
          ></button>
          `}
        </div>
      </div>
    </div>
  `).join('')
}
