// Reusable task rendering components
import type { TaskInfo } from '../data/taskData'

/**
 * Renders a single task card
 */
export function renderTaskCard(
  task: TaskInfo,
  index: number,
  accentColor: string,
  rgba: string,
  isQuizTask: boolean = false
): string {
  return `
    <div 
      id="task-${task.id}"
      class="rounded-lg overflow-hidden cyber-corner" 
      style="background: rgba(10, 14, 39, 0.9); border: 2px solid ${accentColor}; box-shadow: 0 0 15px ${rgba.replace('0.3', '0.2')};"
      data-completed="false"
    >
      <!-- Task Header -->
      <div 
        id="task-header-${task.id}"
        class="p-5 cursor-pointer hover:bg-opacity-20 transition-all"
        style="background: ${rgba.replace('0.3', '0.05')}; border-left: 4px solid ${accentColor};"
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
          
          <!-- Complete Button (hidden for quiz tasks - they auto-complete on passing) -->
          ${!isQuizTask ? `
          <div class="mt-6 flex justify-end">
            <button
              id="complete-btn-${task.id}"
              class="holo-button cyber-font transition-all"
              style="background: linear-gradient(135deg, ${rgba}, ${rgba.replace('0.3', '0.1')}); color: ${accentColor}; border: 2px solid ${accentColor}; padding: 12px 32px; font-size: 14px; letter-spacing: 2px; box-shadow: 0 0 20px ${rgba};"
              onmouseover="this.style.boxShadow='0 0 40px ${rgba.replace('0.3', '0.7')}'; this.style.transform='translateY(-2px)'"
              onmouseout="this.style.boxShadow='0 0 20px ${rgba}'; this.style.transform='translateY(0)'"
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
  `
}

/**
 * Renders all tasks for a module
 */
export function renderAllTasks(
  tasks: TaskInfo[],
  quizTaskId: string,
  accentColor: string,
  rgba: string
): string {
  return tasks
    .map((task, index) => {
      const isQuizTask = task.id === quizTaskId
      return renderTaskCard(task, index, accentColor, rgba, isQuizTask)
    })
    .join('\n')
}
