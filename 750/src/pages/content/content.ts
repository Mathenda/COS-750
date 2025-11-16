import { renderNavbar } from '../../components/navbar'
import { getModuleById, getModulesInOrder } from '../../data/moduleData'
import { getModuleTasks } from '../../data/taskData'
import { renderAllTasks } from '../../components/taskBuilder'
import { renderQuiz } from '../../components/quizBuilder'
import { progressService } from '../../services/ProgressService'

export function renderContentPage(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
  // Start a study session when entering content mode
  // "Viewing content" = any time spent on /content route (home page or module view)
  // Timer pauses when:
  //   - Tab is hidden/minimized
  //   - User navigates away from /content
  // Timer updates every 60 seconds while tab is visible
  progressService.startSession()
  
  // Check if a module is specified in the URL
  const urlParams = new URLSearchParams(window.location.search)
  const moduleParam = urlParams.get('module')
  
  if (moduleParam) {
    const moduleNumber = parseInt(moduleParam, 10)
    if (moduleNumber >= 1 && moduleNumber <= 4) {
      renderModuleView(moduleNumber)
      return
    }
  }
  
  app.innerHTML = `
    <div class="min-h-screen relative" style="position: relative; z-index: 2;">
      <!-- Navigation -->
      ${renderNavbar('content')}

      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <!-- Header -->
        <div class="text-center mb-8 sm:mb-12 relative">
          <div class="inline-flex items-center gap-2 mb-4 sm:mb-6 px-4 sm:px-6 py-2 sm:py-3 rounded-full" style="background: rgba(255, 221, 0, 0.1); border: 1px solid #ffdd00; box-shadow: 0 0 20px rgba(255, 221, 0, 0.3);">
            <div style="width: 10px; height: 10px; border-radius: 50%; background: #ffdd00; box-shadow: 0 0 10px #ffdd00; animation: pulse 2s infinite;"></div>
            <span class="mono-font text-xs sm:text-sm" style="color: #ffdd00; letter-spacing: 1px; word-break: keep-all;">CONTENT_MODE: ACTIVE</span>
          </div>
          
          <h1 class="text-2xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 cyber-font px-2" style="color: #00f5ff; text-shadow: 0 0 30px #00f5ff; letter-spacing: 2px; font-family: 'Orbitron', monospace; word-wrap: break-word;">
            MEMENTO PATTERN
            <span style="display: block; margin-top: 8px; color: #ffdd00; text-shadow: 0 0 30px #ffdd00;">LEARNING MODULES</span>
          </h1>
          
          <p class="text-sm sm:text-lg mono-font mb-4 sm:mb-6 px-4" style="color: #cccccc; text-shadow: 0 0 5px rgba(0, 245, 255, 0.3);">
            Master the Memento pattern through structured modules, each ending with a quiz
          </p>
          
          <div style="height: 2px; width: 200px; background: linear-gradient(90deg, transparent, #ffdd00, transparent); margin: 0 auto;"></div>
        </div>

        <!-- Learning Modules -->
        <div class="space-y-6 sm:space-y-8">
          ${getModulesInOrder().map((module) => `
          <!-- Module ${module.id}: ${module.title} -->
          <div class="rounded-lg p-4 sm:p-8 cyber-corner relative data-stream" style="background: linear-gradient(135deg, ${module.rgba.replace('0.3', '0.1')}, rgba(10, 14, 39, 0.9)); border: 2px solid ${module.color}; border-left: 4px sm:border-left-6px solid ${module.color}; box-shadow: 0 0 30px ${module.rgba}, inset 0 0 30px ${module.rgba.replace('0.3', '0.05')}; overflow: hidden;">
            <div style="position: absolute; top: -2px; right: -2px; width: 20px; height: 20px; border-top: 3px solid ${module.color}; border-right: 3px solid ${module.color};"></div>
            <div style="position: absolute; bottom: -2px; left: -2px; width: 20px; height: 20px; border-bottom: 3px solid #ff006e; border-left: 3px solid #ff006e;"></div>
            
            <div class="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div style="width: 48px; height: 48px; min-width: 48px; border-radius: 12px; background: ${module.rgba.replace('0.3', '0.2')}; border: 2px solid ${module.color}; display: flex; align-items: center; justify-content: center; font-size: 24px;" class="sm:w-60px sm:h-60px sm:text-32px">${module.icon}</div>
              <div class="flex-1 min-w-0">
                <div class="flex flex-wrap items-center gap-2 sm:gap-3 mb-1">
                  <h2 class="text-xl sm:text-3xl font-bold cyber-font" style="color: ${module.color}; text-shadow: 0 0 20px ${module.color}; letter-spacing: 1px; word-break: break-word;">MODULE ${module.id}</h2>
                  <span class="text-xs sm:text-sm mono-font px-2 sm:px-3 py-1 rounded whitespace-nowrap" style="background: ${module.rgba.replace('0.3', '0.2')}; color: ${module.color}; border: 1px solid ${module.color};">${module.difficulty.toUpperCase()}</span>
                </div>
                <h3 class="text-base sm:text-xl font-semibold" style="color: #ffffff; word-break: break-word;">${module.title}</h3>
              </div>
            </div>
            
            <div class="mb-4 sm:mb-6">
              <h4 class="text-base sm:text-lg font-semibold mb-2 sm:mb-3" style="color: ${module.color};">What You'll Learn</h4>
              <ul class="space-y-2 mono-font text-sm sm:text-base" style="color: #cccccc;">
                ${module.learningObjectives.map(objective => `
                <li class="flex items-start gap-2 sm:gap-3">
                  <span style="color: ${module.color}; text-shadow: 0 0 10px ${module.color}; font-size: 14px; min-width: 14px;">▸</span>
                  <span style="word-break: break-word;">${objective}</span>
                </li>
                `).join('')}
              </ul>
            </div>

            <div class="bg-gray-700/30 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
              <details>
                <summary class="text-white text-sm sm:text-base font-semibold cursor-pointer hover:text-cyan-300 mb-2 sm:mb-3 flex items-center gap-2">
                  <span>Content Preview</span>
                </summary>
                <div class="mt-2 sm:mt-3 space-y-3 sm:space-y-4 text-xs sm:text-sm" style="color: #99ccff;">
                  <p class="leading-relaxed" style="word-break: break-word;">
                    ${module.contentPreview.intro}
                  </p>
                  <p class="leading-relaxed" style="word-break: break-word;">
                    ${module.contentPreview.details}
                  </p>
                </div>
              </details>
            </div>

            <div class="mb-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs mono-font" style="color: #99ccff;">Progress</span>
                <span class="text-xs mono-font" style="color: ${module.color};" id="module-${module.id}-progress-text">0%</span>
              </div>
              <div style="height: 6px; background: ${module.rgba.replace('0.3', '0.2')}; border-radius: 3px; overflow: hidden;">
                <div id="module-${module.id}-progress-bar" style="width: 0%; height: 100%; background: linear-gradient(90deg, ${module.color}, #00ff88); box-shadow: 0 0 10px ${module.color}; transition: width 0.3s;"></div>
              </div>
            </div>
            
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <div class="flex items-center gap-2">
                <span class="text-xs sm:text-sm mono-font" style="color: #666;">DURATION:</span>
                <span class="text-xs sm:text-sm mono-font" style="color: ${module.color};">${module.duration}</span>
              </div>
              <button 
                class="content-start-module-btn holo-button cyber-font w-full sm:w-auto"
                style="background: linear-gradient(135deg, ${module.rgba.replace('0.3', '0.2')}, ${module.rgba.replace('0.3', '0.1')}); color: ${module.color}; border: 2px solid ${module.color}; padding: 10px 20px; font-size: 12px; letter-spacing: 2px; box-shadow: 0 0 20px ${module.rgba}; transition: all 0.2s ease;" class="sm:px-28px sm:py-12px sm:text-14px"
                data-hover-shadow="0 0 40px ${module.rgba.replace('0.3', '0.7')}"
                data-normal-shadow="0 0 20px ${module.rgba}"
                onclick="startModule(${module.id})"
              >
                START_MODULE &gt;
              </button>
            </div>
          </div>
          `).join('')}
        </div>

        <!-- Progress Indicator -->
        <div class="mt-8 sm:mt-12 rounded-lg p-4 sm:p-6 cyber-corner relative" style="background: linear-gradient(135deg, rgba(0, 255, 136, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #00ff88; box-shadow: 0 0 30px rgba(0, 255, 136, 0.3);">
          <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid #00ff88; border-left: 2px solid #00ff88;"></div>
          <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid #00ff88; border-right: 2px solid #00ff88;"></div>
          
          <div class="flex items-center justify-between mb-3 sm:mb-4">
            <h3 class="text-base sm:text-xl font-bold cyber-font" style="color: #00ff88; letter-spacing: 1px; word-break: break-word;">OVERALL_PROGRESS</h3>
            <span class="text-xl sm:text-2xl font-bold cyber-font" style="color: #00ff88; text-shadow: 0 0 15px #00ff88;">0%</span>
          </div>
          <div style="height: 10px; background: rgba(0, 255, 136, 0.2); border-radius: 6px; overflow: hidden;" class="sm:h-12px">
            <div style="width: 0%; height: 100%; background: linear-gradient(90deg, #00ff88, #00f5ff); box-shadow: 0 0 15px #00ff88;"></div>
          </div>
          <p class="text-xs sm:text-sm mono-font mt-2 sm:mt-3" style="color: #99ccff; word-break: break-word;">Complete all modules and quizzes to master the Memento pattern</p>
        </div>
      </div>
    </div>
  `

  // Initialize functionality
  initializeContentPage()
}

function updateHomePageProgress(): void {
  const progress = progressService.getProgress()
  
  let totalModuleCompletion = 0
  let moduleCount = 0
  
  // Update each module's progress bar
  getModulesInOrder().forEach(module => {
    const moduleProgress = progress.moduleProgress[module.id]
    const progressBar = document.getElementById(`module-${module.id}-progress-bar`)
    const progressText = document.getElementById(`module-${module.id}-progress-text`)
    
    if (progressBar && progressText) {
      if (moduleProgress) {
        const moduleTaskData = getModuleTasks(module.id)
        if (moduleTaskData) {
          // Total tasks = regular tasks + quiz task
          const totalTasks = moduleTaskData.tasks.length + 1
          const completedTasks = moduleProgress.completedTasks.length
          const percentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
          
          progressBar.style.width = `${percentage}%`
          progressText.textContent = `${percentage}%`
          
          totalModuleCompletion += percentage
          moduleCount++
        }
      } else {
        progressBar.style.width = '0%'
        progressText.textContent = '0%'
        moduleCount++
      }
    }
  })
  
  // Update overall progress bar
  const overallPercentage = moduleCount > 0 ? Math.round(totalModuleCompletion / moduleCount) : 0
  const overallProgressBar = document.querySelector('.mt-8.sm\\:mt-12 .h-10px div, .mt-8.sm\\:mt-12 [style*="height: 10px"] div')
  const overallProgressText = document.querySelector('.mt-8.sm\\:mt-12 .text-xl.sm\\:text-2xl')
  
  if (overallProgressBar) {
    (overallProgressBar as HTMLElement).style.width = `${overallPercentage}%`
  }
  
  if (overallProgressText) {
    overallProgressText.textContent = `${overallPercentage}%`
  }
}

function initializeContentPage(): void {
  // Update progress bars on home page after DOM is ready
  setTimeout(() => updateHomePageProgress(), 0)
  
  // Add hover effects for content start module buttons with data attributes
  const addContentButtonHoverEffects = () => {
    const startButtons = document.querySelectorAll('.content-start-module-btn')
    startButtons.forEach(button => {
      const hoverShadow = button.getAttribute('data-hover-shadow')
      const normalShadow = button.getAttribute('data-normal-shadow')
      
      if (hoverShadow && normalShadow) {
        button.addEventListener('mouseenter', () => {
          ;(button as HTMLElement).style.boxShadow = hoverShadow
        })
        
        button.addEventListener('mouseleave', () => {
          ;(button as HTMLElement).style.boxShadow = normalShadow
        })
      }
    })
  }
  
  addContentButtonHoverEffects()
  
  // Clean up existing event listeners to prevent duplicates
  const oldProgressHandler = (window as any)._progressUpdateHandler
  if (oldProgressHandler) {
    window.removeEventListener('progressUpdated', oldProgressHandler)
  }
  
  // Store reference to handler for cleanup
  const progressHandler = () => {
    const urlParams = new URLSearchParams(window.location.search)
    const moduleParam = urlParams.get('module')
    
    if (moduleParam) {
      // We're in a module view - update module progress
      updateModuleProgress()
    } else {
      // We're on the home page - update all module progress bars
      updateHomePageProgress()
    }
  }
  ;(window as any)._progressUpdateHandler = progressHandler
  
  // Listen for progress updates to refresh UI immediately
  window.addEventListener('progressUpdated', progressHandler)
  
  // Clean up existing functions
  delete (window as any).startModule
  delete (window as any).toggleTask
  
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
      
      // Get module number for progress tracking
      const urlParams = new URLSearchParams(window.location.search)
      const moduleParam = urlParams.get('module')
      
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
        
        // Track task incompletion in ProgressService
        if (moduleParam) {
          const moduleNumber = parseInt(moduleParam, 10)
          progressService.uncompleteTask(moduleNumber, taskId)
        }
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
        
        // Track task completion in ProgressService
        if (moduleParam) {
          const moduleNumber = parseInt(moduleParam, 10)
          progressService.completeTask(moduleNumber, taskId)
        }
      }
      
      // Update progress display
      updateModuleProgress()
    }
  }

  ;(window as any).backToModules = () => {
    ;(window as any).app.router.navigate('/content')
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

  // Generic function to select quiz answer
  ;(window as any).selectAnswer = (questionId: string, answer: string) => {
    // Get the clicked option to determine module color
    const clickedOption = document.querySelector(`[data-question="${questionId}"][data-answer="${answer}"]`)
    if (!clickedOption) return
    
    const computedStyle = window.getComputedStyle(clickedOption)
    const borderColor = computedStyle.borderColor
    
    // Extract RGB values to create background colors
    const rgbMatch = borderColor.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/)
    const defaultBg = rgbMatch ? `rgba(${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]}, 0.05)` : 'rgba(0, 245, 255, 0.05)'
    const selectedBg = rgbMatch ? `rgba(${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]}, 0.2)` : 'rgba(0, 245, 255, 0.2)'
    const shadowColor = rgbMatch ? `rgba(${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]}, 0.4)` : 'rgba(0, 245, 255, 0.4)'
    
    // Remove previous selection - reset all options for this question
    const options = document.querySelectorAll(`[data-question="${questionId}"]`)
    options.forEach(opt => {
      opt.classList.remove('selected')
      const optElement = opt as HTMLElement
      optElement.style.background = defaultBg
      optElement.style.borderColor = borderColor
      optElement.style.boxShadow = 'none'
    })
    
    // Select the clicked answer
    clickedOption.classList.add('selected')
    const selectedElement = clickedOption as HTMLElement
    selectedElement.style.background = selectedBg
    selectedElement.style.borderColor = borderColor
    selectedElement.style.boxShadow = `0 0 15px ${shadowColor}`
    
    // Store answer
    if (!(window as any).quizAnswers) {
      ;(window as any).quizAnswers = {}
    }
    ;(window as any).quizAnswers[questionId] = answer
  }

  // Generic quiz submission function
  ;(window as any).submitQuizGeneric = (moduleNumber: number, correctAnswers: Record<string, string>, taskId: string, passMessage: string) => {
    // Check if quiz already passed - prevent retaking
    const progress = progressService.getProgress()
    const moduleProgress = progress.moduleProgress[moduleNumber]
    if (moduleProgress && moduleProgress.quizPassed) {
      alert('⚠️ You have already passed this quiz! Retaking is not allowed.')
      return
    }
    
    const answers = (window as any).quizAnswers || {}
    
    let score = 0
    let total = Object.keys(correctAnswers).length
    
    // Grade all questions
    Object.keys(correctAnswers).forEach(qId => {
      const userAnswer = answers[qId]?.toLowerCase().trim().replace(/\s+/g, '')
      const correctAnswer = correctAnswers[qId].toLowerCase().replace(/\s+/g, '')
      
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
    const passed = score === total
    
    // Track quiz completion in ProgressService
    progressService.completeQuiz(moduleNumber, passed, percentage)
    
    // Show results
    const resultsDiv = document.getElementById(`quiz-results-module${moduleNumber}`)
    if (resultsDiv) {
      resultsDiv.classList.remove('hidden')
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
            ${passed ? passMessage : 'Review the material and try again. You need 100% to pass.'}
          </p>
        </div>
      `
      
      // Auto-complete the quiz task if passed
      if (passed) {
        // Complete quiz task in progress tracking first
        progressService.completeTask(moduleNumber, taskId)
        
        setTimeout(() => {
          // Update UI to show quiz task as complete
          ;(window as any).completeTask(taskId)
          
          // Check if all tasks are complete before completing module
          const moduleTaskData = getModuleTasks(moduleNumber)
          if (moduleTaskData) {
            const progress = progressService.getProgress()
            const moduleProgress = progress.moduleProgress[moduleNumber]
            const totalTasks = moduleTaskData.tasks.length + 1 // +1 for quiz
            
            if (moduleProgress && moduleProgress.completedTasks.length >= totalTasks) {
              progressService.completeModule(moduleNumber)
            }
          }
        }, 500)
      }
      
      // Expand the task content to show results
      const taskContent = document.getElementById(`task-content-${taskId}`)
      if (taskContent) {
        taskContent.style.maxHeight = '5000px'
      }
    }
  }

  // Dynamically create quiz submission functions for all modules
  function setupQuizSubmitFunctions() {
    // Clean up any existing functions to prevent duplicates
    delete (window as any).submitQuiz
    delete (window as any).submitQuizModule1
    delete (window as any).submitQuizModule2
    delete (window as any).submitQuizModule3
    delete (window as any).submitQuizModule4
    delete (window as any).completeTask
    delete (window as any).checkFillBlank
    delete (window as any).checkCode
    
    const moduleTaskData1 = getModuleTasks(1)
    const moduleTaskData2 = getModuleTasks(2)
    const moduleTaskData3 = getModuleTasks(3)
    const moduleTaskData4 = getModuleTasks(4)
    
    if (moduleTaskData1) {
      const correctAnswers1: Record<string, string> = {}
      moduleTaskData1.quiz.questions.forEach(q => {
        correctAnswers1[q.id] = q.correctAnswer
      })
      
      ;(window as any).submitQuiz = () => {
        ;(window as any).submitQuizGeneric(1, correctAnswers1, moduleTaskData1.quiz.taskId, moduleTaskData1.quiz.passMessage)
      }
      
      ;(window as any).submitQuizModule1 = (window as any).submitQuiz
    }
    
    if (moduleTaskData2) {
      const correctAnswers2: Record<string, string> = {}
      moduleTaskData2.quiz.questions.forEach(q => {
        correctAnswers2[q.id] = q.correctAnswer
      })
      
      ;(window as any).submitQuizModule2 = () => {
        ;(window as any).submitQuizGeneric(2, correctAnswers2, moduleTaskData2.quiz.taskId, moduleTaskData2.quiz.passMessage)
      }
    }
    
    if (moduleTaskData3) {
      const correctAnswers3: Record<string, string> = {}
      moduleTaskData3.quiz.questions.forEach(q => {
        correctAnswers3[q.id] = q.correctAnswer
      })
      
      ;(window as any).submitQuizModule3 = () => {
        ;(window as any).submitQuizGeneric(3, correctAnswers3, moduleTaskData3.quiz.taskId, moduleTaskData3.quiz.passMessage)
      }
    }
    
    if (moduleTaskData4) {
      const correctAnswers4: Record<string, string> = {}
      moduleTaskData4.quiz.questions.forEach(q => {
        correctAnswers4[q.id] = q.correctAnswer
      })
      
      ;(window as any).submitQuizModule4 = () => {
        ;(window as any).submitQuizGeneric(4, correctAnswers4, moduleTaskData4.quiz.taskId, moduleTaskData4.quiz.passMessage)
      }
    }
  }
  
  // Call setup function
  setupQuizSubmitFunctions()
  
  // Define helper functions (will be cleaned up on next render)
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
  // Get current module number from URL
  const urlParams = new URLSearchParams(window.location.search)
  const moduleParam = urlParams.get('module')
  
  if (!moduleParam) return
  
  const moduleNumber = parseInt(moduleParam, 10)
  const moduleTaskData = getModuleTasks(moduleNumber)
  
  if (!moduleTaskData) return
  
  // Get progress from service
  const progress = progressService.getProgress()
  const moduleProgress = progress.moduleProgress[moduleNumber]
  
  console.log('[updateModuleProgress]', {
    moduleNumber,
    moduleProgress,
    totalTasksInData: moduleTaskData.tasks.length
  })
  
  if (!moduleProgress) {
    const progressBar = document.getElementById('module-progress-bar')
    const progressText = document.getElementById('module-progress-text')
    if (progressBar && progressText) {
      progressBar.style.width = '0%'
      progressText.textContent = '0%'
    }
    return
  }
  
  // Total tasks = regular tasks + quiz task
  const totalTasks = moduleTaskData.tasks.length + 1
  const completedTasks = moduleProgress.completedTasks.length
  const percentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
  
  console.log('[updateModuleProgress] Progress calculation:', {
    completedTasks,
    totalTasks,
    percentage,
    completedTaskIds: moduleProgress.completedTasks
  })
  
  const progressBar = document.getElementById('module-progress-bar')
  const progressText = document.getElementById('module-progress-text')
  
  if (progressBar && progressText) {
    progressBar.style.width = `${percentage}%`
    progressText.textContent = `${percentage}%`
    console.log('[updateModuleProgress] Updated UI:', { percentage })
  } else {
    console.log('[updateModuleProgress] Progress elements not found!')
  }
  
  // Show completion animation immediately when module reaches 100%
  // Check persistent storage to prevent showing again
  if (percentage === 100 && !document.getElementById('completion-overlay') && !progressService.hasShownCompletionAnimation(moduleNumber)) {
    showModuleCompletionAnimation()
    // Mark in persistent storage that animation was shown
    progressService.markCompletionAnimationShown(moduleNumber)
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
        animation: pulse 1.5s infinite;
        box-shadow: 0 0 60px rgba(0, 255, 136, 0.8);
      ">
        ⭐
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
        justify-content: center;
        margin-bottom: 40px;
      ">
        <div>
          <div class="cyber-font" style="color: #ffdd00; font-size: 36px; text-shadow: 0 0 20px #ffdd00;">100%</div>
          <div class="mono-font" style="color: #999; font-size: 14px;">COMPLETION</div>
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
        class="completion-continue-btn"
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
      
      @keyframes scanline {
        0% { 
          transform: translateY(0);
        }
        100% { 
          transform: translateY(calc(100vh));
        }
      }
      
      @keyframes flicker {
        0% { opacity: 0.27861; }
        5% { opacity: 0.34769; }
        10% { opacity: 0.23604; }
        15% { opacity: 0.90626; }
        20% { opacity: 0.18128; }
        25% { opacity: 0.83891; }
        30% { opacity: 0.65583; }
        35% { opacity: 0.67807; }
        40% { opacity: 0.26559; }
        45% { opacity: 0.84693; }
        50% { opacity: 0.96019; }
        55% { opacity: 0.08594; }
        60% { opacity: 0.20313; }
        65% { opacity: 0.71988; }
        70% { opacity: 0.53455; }
        75% { opacity: 0.37288; }
        80% { opacity: 0.71428; }
        85% { opacity: 0.70419; }
        90% { opacity: 0.7003; }
        95% { opacity: 0.36108; }
        100% { opacity: 0.24387; }
      }
    </style>
  `
  
  document.body.appendChild(overlay)
}

function renderVideoComponent(module: { videoPlaceholder: string; color: string; rgba: string }): string {
  const getRgbValues = (color: string): string => {
    if (color === '#00f5ff') return '0, 245, 255';
    if (color === '#b300ff') return '179, 0, 255';
    if (color === '#ffdd00') return '255, 221, 0';
    return '0, 245, 255';
  };

  if (module.videoPlaceholder.startsWith('http')) {
    return `
      <div class="aspect-video bg-gray-900 relative">
        <iframe 
          src="${module.videoPlaceholder.replace('/view?usp=drive_link', '/preview')}"
          width="100%" 
          height="100%" 
          frameborder="0"
          allow="autoplay; encrypted-media"
          allowfullscreen
          style="display: block;"
        ></iframe>
        <!-- Scanline Overlay - Static Lines -->
        <div style="
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          background: repeating-linear-gradient(
            0deg,
            rgba(0, 0, 0, 0.15) 0px,
            rgba(0, 0, 0, 0.15) 1px,
            transparent 1px,
            transparent 2px
          );
          z-index: 10;
        "></div>
        <!-- Moving Scanline -->
        <div style="
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 5px;
          pointer-events: none;
          background: linear-gradient(
            to bottom,
            transparent 0%,
            rgba(255, 255, 255, 0.6) 50%,
            transparent 100%
          );
          box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
          z-index: 11;
          animation: scanline 3s linear infinite;
          will-change: transform;
        "></div>
        <!-- CRT Flicker -->
        <div style="
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          background: linear-gradient(
            to bottom,
            rgba(${getRgbValues(module.color)}, 0.03) 0%,
            transparent 50%,
            rgba(${getRgbValues(module.color)}, 0.03) 100%
          );
          z-index: 9;
          animation: flicker 0.15s infinite;
        "></div>
      </div>
    `;
  } else {
    return `
      <div class="aspect-video bg-gray-900 flex items-center justify-center relative" style="background: linear-gradient(135deg, rgba(0, 0, 0, 0.8), rgba(10, 14, 39, 0.9));">
        <div class="text-center">
          <div style="font-size: 64px; margin-bottom: 16px; opacity: 0.3;">▶</div>
          <div class="text-xl font-bold cyber-font mb-2" style="color: ${module.color}; text-shadow: 0 0 10px ${module.color};">VIDEO_PLACEHOLDER</div>
          <div class="text-sm mono-font" style="color: #666;">${module.videoPlaceholder}</div>
          <div class="text-xs mono-font mt-4" style="color: #666;">// YouTube or Google Drive video will be embedded here</div>
        </div>
      </div>
    `;
  }
}

function renderModuleView(moduleNumber: number): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
  const module = getModuleById(moduleNumber)
  if (!module) {
    console.error(`Module ${moduleNumber} not found`)
    return
  }
  
  // Update session to track which module is being viewed
  progressService.startSession(moduleNumber)
  
  app.innerHTML = `
    <div class="min-h-screen relative" style="position: relative; z-index: 2;">
      <!-- Navigation -->
      ${renderNavbar('content')}

      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
        <!-- Back Button -->
        <button 
          onclick="backToModules()"
          class="mb-4 sm:mb-6 flex items-center gap-2 mono-font text-xs sm:text-sm hover:translate-x-[-4px] transition-transform"
          style="color: ${module.color};"
        >
          <span style="font-size: 16px;" class="sm:text-18px">←</span>
          <span>BACK_TO_MODULES</span>
        </button>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <!-- Main Content Area (Left 2/3) -->
          <div class="lg:col-span-2 space-y-4 sm:space-y-6">
            <!-- Module Header -->
            <div class="rounded-lg p-4 sm:p-6 cyber-corner relative" style="background: linear-gradient(135deg, ${module.rgba}, rgba(10, 14, 39, 0.9)); border: 2px solid ${module.color}; box-shadow: 0 0 30px ${module.rgba};">
              <div class="flex items-center gap-3 sm:gap-4">
                <div style="width: 40px; height: 40px; min-width: 40px; border-radius: 10px; background: ${module.rgba}; border: 2px solid ${module.color}; display: flex; align-items: center; justify-content: center; font-size: 22px;" class="sm:w-50px sm:h-50px sm:text-28px">${module.icon}</div>
                <div class="min-w-0">
                  <div class="text-xs sm:text-sm mono-font mb-1" style="color: ${module.color};">MODULE ${moduleNumber}</div>
                  <h1 class="text-lg sm:text-2xl font-bold cyber-font" style="color: #ffffff; letter-spacing: 1px; word-break: break-word;">${module.title}</h1>
                </div>
              </div>
            </div>

            <!-- Video Component -->
            <div class="rounded-lg overflow-hidden" style="background: rgba(10, 14, 39, 0.9); border: 2px solid ${module.color}; box-shadow: 0 0 20px ${module.rgba};">
              ${renderVideoComponent(module)}
              <div class="p-3 sm:p-4 border-t" style="border-color: ${module.color};">
                <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
                  <div class="text-xs sm:text-sm mono-font" style="color: #cccccc;">Video Tutorial</div>
                  <div class="text-xs mono-font" style="color: #666;">Duration: ${module.videoDuration}</div>
                </div>
              </div>
            </div>

            <!-- Tasks Section -->
            <div class="space-y-3 sm:space-y-4">
              ${renderTasks(moduleNumber, module.color)}
            </div>
          </div>

          <!-- Progress Sidebar (Right 1/3) -->
          <div class="lg:col-span-1">
            <div class="lg:sticky lg:top-6 space-y-4 sm:space-y-6">
              <!-- Progress Card -->
              <div class="rounded-lg p-4 sm:p-6 cyber-corner relative" style="background: linear-gradient(135deg, rgba(0, 255, 136, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #00ff88; box-shadow: 0 0 30px rgba(0, 255, 136, 0.3);">
                <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid #00ff88; border-left: 2px solid #00ff88;"></div>
                <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid #00ff88; border-right: 2px solid #00ff88;"></div>
                
                <h3 class="text-base sm:text-lg font-bold cyber-font mb-3 sm:mb-4" style="color: #00ff88; letter-spacing: 1px; word-break: break-word;">PROGRESS</h3>
                
                <div class="mb-3 sm:mb-4">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-xs sm:text-sm mono-font" style="color: #cccccc;">Tasks Completed</span>
                    <span id="module-progress-text" class="text-lg sm:text-xl font-bold cyber-font" style="color: #00ff88; text-shadow: 0 0 10px #00ff88;">0%</span>
                  </div>
                  <div style="height: 8px; background: rgba(0, 255, 136, 0.2); border-radius: 5px; overflow: hidden;" class="sm:h-10px">
                    <div id="module-progress-bar" style="width: 0%; height: 100%; background: linear-gradient(90deg, #00ff88, #00f5ff); box-shadow: 0 0 10px #00ff88; transition: width 0.3s;"></div>
                  </div>
                </div>

                <div class="space-y-2 text-xs sm:text-sm mono-font" style="color: #99ccff;">
                  <div class="flex items-center justify-between">
                    <span>Quiz:</span>
                  </div>
                  <p class="text-xs" style="color: #666; word-break: break-word;">Complete all tasks then take the quiz</p>
                </div>
              </div>

              <!-- Module Info -->
              <div class="rounded-lg p-4 sm:p-6" style="background: rgba(10, 14, 39, 0.9); border: 2px solid ${module.color}; box-shadow: 0 0 20px ${module.rgba};">
                <h3 class="text-base sm:text-lg font-bold cyber-font mb-3 sm:mb-4" style="color: ${module.color}; letter-spacing: 1px; word-break: break-word;">INFO</h3>
                
                <div class="space-y-3 text-xs sm:text-sm mono-font" style="color: #cccccc;">
                  <div class="flex items-start gap-3">
                    <span style="color: ${module.color};">⏱</span>
                    <div>
                      <div class="font-semibold" style="color: #ffffff;">Duration</div>
                      <div style="color: #999;">${module.duration}</div>
                    </div>
                  </div>
                  
                  <div class="flex items-start gap-3">
                    <span style="color: ${module.color};">📝</span>
                    <div>
                      <div class="font-semibold" style="color: #ffffff;">Tasks</div>
                      <div style="color: #999;">${(() => {
                        const moduleTaskData = getModuleTasks(moduleNumber)
                        const taskCount = moduleTaskData ? moduleTaskData.tasks.length : module.objectives
                        return `${taskCount} tasks + 1 quiz`
                      })()}</div>
                    </div>
                  </div>
                  
                  <div class="flex items-start gap-3">
                    <span style="color: ${module.color};">🎯</span>
                    <div>
                      <div class="font-semibold" style="color: #ffffff;">Difficulty</div>
                      <div style="color: #999;">${module.difficulty}</div>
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
  
  // Load persisted progress after DOM is fully ready
  setTimeout(() => {
    loadPersistedProgress(moduleNumber)
    updateModuleProgress()
  }, 0)
}

function loadPersistedProgress(moduleNumber: number): void {
  const progress = progressService.getProgress()
  const moduleProgress = progress.moduleProgress[moduleNumber]
  
  if (moduleProgress) {
    // Mark persisted tasks as completed in the UI
    moduleProgress.completedTasks.forEach(taskId => {
      const taskElement = document.getElementById(`task-${taskId}`)
      const taskHeader = document.getElementById(`task-header-${taskId}`)
      const completeBtn = document.getElementById(`complete-btn-${taskId}`)
      
      if (taskElement && taskHeader && completeBtn) {
        taskElement.setAttribute('data-completed', 'true')
        taskHeader.style.borderLeft = '4px solid #00ff88'
        taskHeader.style.background = 'rgba(0, 255, 136, 0.1)'
        completeBtn.innerHTML = '✓ COMPLETED'
        completeBtn.style.background = 'linear-gradient(135deg, rgba(0, 255, 136, 0.2), rgba(0, 255, 136, 0.1))'
        completeBtn.style.color = '#00ff88'
        completeBtn.style.borderColor = '#00ff88'
        completeBtn.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.4)'
      }
    })
  }
}

function renderTasks(moduleNumber: number, accentColor: string): string {
  // Get task data for this module
  const moduleTaskData = getModuleTasks(moduleNumber)
  
  if (!moduleTaskData) {
    console.error(`No task data found for module ${moduleNumber}`)
    return '<p class="text-sm mono-font" style="color: #ff006e;">No tasks available for this module.</p>'
  }
  
  // Get module color info from MODULES
  const module = getModuleById(moduleNumber)
  const rgba = module?.rgba || 'rgba(0, 245, 255, 0.3)'
  
  // Combine regular tasks with the quiz task
  const allTasks = [
    ...moduleTaskData.tasks,
    {
      id: moduleTaskData.quiz.taskId,
      title: moduleTaskData.quiz.title,
      description: moduleTaskData.quiz.description,
      content: renderQuiz(
        moduleTaskData.quiz.questions,
        moduleNumber,
        accentColor,
        rgba,
        `submitQuizModule${moduleNumber}`
      )
    }
  ]
  
  // Render all tasks using the reusable task builder
  return renderAllTasks(allTasks, moduleTaskData.quiz.taskId, accentColor, rgba)
}
