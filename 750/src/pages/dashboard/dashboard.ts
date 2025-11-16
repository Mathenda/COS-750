import { renderNavbar } from '../../components/navbar'
import { getModulesInOrder, getTotalModules } from '../../data/moduleData'
import { dashboardViewModel } from '../../viewmodels/DashboardViewModel'
import { progressService } from '../../services/ProgressService'
import { getModuleTasks } from '../../data/taskData'

export function renderDashboardPage(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
  // Get real-time metrics from ViewModel
  const metrics = dashboardViewModel.getMetrics()
  
  const userData = {
    name: 'Agent',
    role: 'Infiltration Specialist',
    level: 'B1',
    joinDate: 'Nov 2025',
    totalModules: getTotalModules(),
    storyProgress: 0
  }

  app.innerHTML = `
    <div class="min-h-screen relative" style="position: relative; z-index: 2;">
      <!-- Navigation -->
      ${renderNavbar('dashboard')}

      <div class="max-w-7xl mx-auto px-4 py-8">
        <!-- Header with User Profile -->
        <div class="mb-8 rounded-lg p-8 cyber-corner relative" style="background: linear-gradient(135deg, rgba(0, 245, 255, 0.05), rgba(10, 14, 39, 0.9)); border: 2px solid #00f5ff; box-shadow: 0 0 30px rgba(0, 245, 255, 0.3);">
          <div style="position: absolute; top: -2px; right: -2px; width: 30px; height: 30px; border-top: 3px solid #00f5ff; border-right: 3px solid #00f5ff;"></div>
          <div style="position: absolute; bottom: -2px; left: -2px; width: 30px; height: 30px; border-bottom: 3px solid #ff006e; border-left: 3px solid #ff006e;"></div>
          
          <div class="flex items-start justify-between flex-wrap gap-6">
            <div class="flex items-center gap-6">
              <!-- User Avatar -->
              <div style="width: 100px; height: 100px; border-radius: 50%; background: linear-gradient(135deg, #00f5ff, #b300ff); padding: 4px; box-shadow: 0 0 30px rgba(0, 245, 255, 0.5);">
                <div style="width: 100%; height: 100%; border-radius: 50%; background: #0a0e27; display: flex; align-items: center; justify-content: center; font-size: 40px; border: 2px solid rgba(0, 245, 255, 0.3);">
                  👤
                </div>
              </div>
              
              <!-- User Info -->
              <div>
                <h1 class="text-3xl font-bold mb-2 cyber-font" style="color: #ffffff; letter-spacing: 2px;">${userData.name}</h1>
                <div class="flex items-center gap-4 mb-2">
                  <span class="mono-font text-sm px-3 py-1 rounded" style="background: rgba(0, 245, 255, 0.2); color: #00f5ff; border: 1px solid #00f5ff;">${userData.role}</span>
                  <span class="mono-font text-sm" style="color: #99ccff;">Level ${userData.level}</span>
                </div>
                <div class="flex items-center gap-2">
                  <div style="width: 8px; height: 8px; border-radius: 50%; background: #00ff88; box-shadow: 0 0 10px #00ff88;"></div>
                  <span class="mono-font text-sm" style="color: #666;">Member since ${userData.joinDate}</span>
                </div>
              </div>
            </div>
            
            <!-- Quick Stats -->
            <div class="flex gap-6">
              <div class="text-center">
                <div class="text-2xl font-bold cyber-font mb-1" style="color: #ffdd00; text-shadow: 0 0 15px #ffdd00;">${userData.storyProgress}%</div>
                <div class="text-xs mono-font" style="color: #666;">STORY PROGRESS</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Main Content Grid -->
        <div class="grid lg:grid-cols-3 gap-6">
          <!-- Left Column: Courses and Recent Activity -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Current Courses -->
            <div>
              <div class="flex items-center justify-between mb-4">
                <h2 class="text-2xl font-bold cyber-font" style="color: #00f5ff; text-shadow: 0 0 15px #00f5ff; letter-spacing: 2px;">MY_COURSES</h2>
              </div>
              
              <div class="space-y-4">
                ${getModulesInOrder().map((module, index) => `
                <!-- Course ${module.id}: ${module.title} -->
                <div class="rounded-lg p-6 cyber-corner relative cursor-pointer data-stream" 
                     style="background: linear-gradient(135deg, ${module.rgba.replace('0.3', '0.1')}, rgba(10, 14, 39, 0.9)); border: 2px solid ${module.color}; box-shadow: 0 0 20px ${module.rgba.replace('0.3', '0.2')}; transition: all 0.3s;"
                     onmouseover="this.style.boxShadow='0 0 40px ${module.rgba.replace('0.3', '0.4')}'; this.style.transform='translateX(4px)'"
                     onmouseout="this.style.boxShadow='0 0 20px ${module.rgba.replace('0.3', '0.2')}'; this.style.transform='translateX(0)'"
                     onclick="window.app.router.navigate('/content?module=${module.id}')">
                  <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid ${module.color}; border-left: 2px solid ${module.color};"></div>
                  <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid ${module.color}; border-right: 2px solid ${module.color};"></div>
                  
                  <div class="flex items-start gap-4">
                    <div style="width: 60px; height: 60px; border-radius: 12px; background: ${module.rgba.replace('0.3', '0.2')}; border: 2px solid ${module.color}; display: flex; align-items: center; justify-content: center; font-size: 28px; flex-shrink: 0;">${module.icon}</div>
                    <div class="flex-1">
                      <div class="flex items-center gap-3 mb-2">
                        <h3 class="text-xl font-bold" style="color: #ffffff;">${module.shortTitle || module.title}</h3>
                        <span class="text-xs mono-font px-2 py-1 rounded" style="background: ${module.rgba.replace('0.3', '0.2')}; color: ${module.color}; border: 1px solid ${module.color};">${module.difficulty.toUpperCase()}</span>
                      </div>
                      <p class="text-sm mono-font mb-3" style="color: #99ccff;">${module.description}</p>
                      <div class="flex items-center gap-3">
                        <div class="flex items-center gap-2 flex-1">
                          <div style="flex: 1; height: 6px; background: ${module.rgba.replace('0.3', '0.2')}; border-radius: 3px; overflow: hidden;">
                            <div id="dashboard-module-${module.id}-progress-bar" style="width: 0%; height: 100%; background: linear-gradient(90deg, ${module.color}, #00ff88); box-shadow: 0 0 10px ${module.color}; transition: width 0.3s;"></div>
                          </div>
                          <span id="dashboard-module-${module.id}-progress-text" class="text-xs mono-font" style="color: #666;">0%</span>
                        </div>
                        <button class="text-xs mono-font px-3 py-1" style="color: ${index === 0 ? module.color : '#666'}; border: 1px solid ${index === 0 ? module.color : '#666'}; border-radius: 4px;">${index === 0 ? 'CONTINUE' : 'START'} &gt;</button>
                      </div>
                    </div>
                  </div>
                </div>
                `).join('')}
              </div>
            </div>

            <!-- Completed Courses -->
            <div>
              <h2 class="text-xl font-bold cyber-font mb-4" style="color: #00ff88; text-shadow: 0 0 15px #00ff88; letter-spacing: 2px;">COMPLETED_COURSES</h2>
              <div class="rounded-lg p-6 text-center" style="background: rgba(10, 14, 39, 0.6); border: 2px dashed #333;">
                <div style="font-size: 48px; margin-bottom: 12px; opacity: 0.3;">✓</div>
                <p class="mono-font text-sm" style="color: #666;">No completed courses yet. Start your learning journey!</p>
              </div>
            </div>
          </div>

          <!-- Right Column: Statistics and Analytics -->
          <div class="space-y-6">
            <!-- Performance Metrics -->
            <div class="rounded-lg p-6 cyber-corner relative" style="background: linear-gradient(135deg, rgba(0, 245, 255, 0.05), rgba(10, 14, 39, 0.9)); border: 2px solid #00f5ff; box-shadow: 0 0 20px rgba(0, 245, 255, 0.3);">
              <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid #00f5ff; border-left: 2px solid #00f5ff;"></div>
              <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid #00f5ff; border-right: 2px solid #00f5ff;"></div>
              
              <h3 class="text-lg font-bold cyber-font mb-4" style="color: #00f5ff; letter-spacing: 2px;">PERFORMANCE_METRICS</h3>
              
              <div class="space-y-4">
                <div class="text-center p-4 rounded" style="background: rgba(0, 245, 255, 0.1); border: 1px solid rgba(0, 245, 255, 0.3);">
                  <div class="text-3xl font-bold cyber-font mb-1" style="color: #00f5ff; text-shadow: 0 0 20px #00f5ff;">${metrics.studyTimeFormatted}</div>
                  <div class="text-xs mono-font" style="color: #99ccff;">TOTAL STUDY TIME</div>
                </div>
                
                <div class="grid grid-cols-2 gap-3">
                  <div class="text-center p-3 rounded" style="background: rgba(179, 0, 255, 0.1); border: 1px solid rgba(179, 0, 255, 0.3);">
                    <div class="text-2xl font-bold cyber-font mb-1" style="color: #b300ff; text-shadow: 0 0 15px #b300ff;">${metrics.completedModules}</div>
                    <div class="text-xs mono-font" style="color: #99ccff;">Modules</div>
                  </div>
                  <div class="text-center p-3 rounded" style="background: rgba(255, 221, 0, 0.1); border: 1px solid rgba(255, 221, 0, 0.3);">
                    <div class="text-2xl font-bold cyber-font mb-1" style="color: #ffdd00; text-shadow: 0 0 15px #ffdd00;">${metrics.completedTasks}</div>
                    <div class="text-xs mono-font" style="color: #99ccff;">Tasks</div>
                  </div>
                </div>
                
                <div class="space-y-3">
                  <div>
                    <div class="flex items-center justify-between mb-2">
                      <span class="text-xs mono-font" style="color: #99ccff;">Module Progress</span>
                      <span class="text-xs mono-font" style="color: #00ff88;">${metrics.completedModules}/${metrics.totalModules}</span>
                    </div>
                    <div style="height: 6px; background: rgba(0, 255, 136, 0.2); border-radius: 3px; overflow: hidden;">
                      <div style="width: ${metrics.moduleProgressPercentage}%; height: 100%; background: linear-gradient(90deg, #00ff88, #00f5ff); box-shadow: 0 0 10px #00ff88;"></div>
                    </div>
                  </div>
                  
                  <div>
                    <div class="flex items-center justify-between mb-2">
                      <span class="text-xs mono-font" style="color: #99ccff;">Story Completion</span>
                      <span class="text-xs mono-font" style="color: #ffdd00;">0%</span>
                    </div>
                    <div style="height: 6px; background: rgba(255, 221, 0, 0.2); border-radius: 3px; overflow: hidden;">
                      <div style="width: 0%; height: 100%; background: linear-gradient(90deg, #ffdd00, #ff6600); box-shadow: 0 0 10px #ffdd00;"></div>
                    </div>
                  </div>
                  
                  <div>
                    <div class="flex items-center justify-between mb-2">
                      <span class="text-xs mono-font" style="color: #99cccc;">Quizzes Passed</span>
                      <span class="text-xs mono-font" style="color: #ff006e;">${metrics.quizzesPassed}/${metrics.totalQuizzes}</span>
                    </div>
                    <div style="height: 6px; background: rgba(255, 0, 110, 0.2); border-radius: 3px; overflow: hidden;">
                      <div style="width: ${metrics.quizPassPercentage}%; height: 100%; background: linear-gradient(90deg, #ff006e, #b300ff); box-shadow: 0 0 10px #ff006e;"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Activity Streak -->
            <div class="rounded-lg p-6 cyber-corner relative" style="background: linear-gradient(135deg, rgba(255, 0, 110, 0.05), rgba(10, 14, 39, 0.9)); border: 2px solid #ff006e; box-shadow: 0 0 20px rgba(255, 0, 110, 0.3);">
              <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid #ff006e; border-left: 2px solid #ff006e;"></div>
              <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid #ff006e; border-right: 2px solid #ff006e;"></div>
              
              <h3 class="text-lg font-bold cyber-font mb-4" style="color: #ff006e; letter-spacing: 2px;">ACTIVITY_STREAK</h3>
              
              <div class="text-center mb-4">
                <div class="text-5xl font-bold cyber-font mb-2" style="color: #ff006e; text-shadow: 0 0 25px #ff006e;">${metrics.currentStreak}</div>
                <div class="text-sm mono-font" style="color: #99ccff;">DAYS IN A ROW</div>
              </div>
              
              <div class="space-y-3">
                <div class="flex items-center justify-between p-2 rounded" style="background: rgba(255, 0, 110, 0.1);">
                  <span class="text-xs mono-font" style="color: #99ccff;">Longest Streak</span>
                  <span class="text-sm font-bold cyber-font" style="color: #ff006e;">${metrics.longestStreak} day${metrics.longestStreak !== 1 ? 's' : ''}</span>
                </div>
                <div class="flex items-center justify-between p-2 rounded" style="background: rgba(255, 0, 110, 0.1);">
                  <span class="text-xs mono-font" style="color: #99ccff;">Last Activity</span>
                  <span class="text-sm font-bold cyber-font" style="color: #666;">Never</span>
                </div>
              </div>
              
              <div class="mt-4 p-3 rounded text-center" style="background: rgba(255, 221, 0, 0.1); border: 1px dashed #ffdd00;">
                <div class="text-xs mono-font" style="color: #ffdd00;">🔥 Start learning to build your streak!</div>
              </div>
            </div>
            
            <!-- Progress Reset -->
            <div class="rounded-lg p-6 cyber-corner relative" style="background: linear-gradient(135deg, rgba(255, 0, 110, 0.05), rgba(10, 14, 39, 0.9)); border: 2px solid #666; box-shadow: 0 0 20px rgba(255, 0, 110, 0.2);">
              <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid #666; border-left: 2px solid #666;"></div>
              <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid #666; border-right: 2px solid #666;"></div>
              
              <h3 class="text-lg font-bold cyber-font mb-3" style="color: #666; letter-spacing: 2px;">DANGER_ZONE</h3>
              
              <p class="text-xs mono-font mb-4" style="color: #999;">Reset all learning progress. This action cannot be undone.</p>
              
              <button 
                onclick="resetProgress()"
                class="w-full py-2 px-4 rounded mono-font text-sm transition-all"
                style="background: rgba(255, 0, 110, 0.1); color: #ff006e; border: 1px solid #ff006e;"
                onmouseover="this.style.background='rgba(255, 0, 110, 0.2)'; this.style.boxShadow='0 0 20px rgba(255, 0, 110, 0.4)'"
                onmouseout="this.style.background='rgba(255, 0, 110, 0.1)'; this.style.boxShadow='none'"
              >
                RESET_PROGRESS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
  
  // Setup reset progress function
  ;(window as any).resetProgress = () => {
    if (confirm('⚠️ WARNING: This will permanently delete all your learning progress (modules, tasks, quizzes, streaks, study time).\\n\\nStory mode data will NOT be affected.\\n\\nAre you sure you want to continue?')) {
      if (confirm('This is your last chance. Really reset ALL progress?')) {
        dashboardViewModel.resetProgress()
        alert('✓ Progress has been reset successfully!')
        // Reload page to show fresh state
        window.location.reload()
      }
    }
  }
  
  // Update dashboard course progress bars after DOM is ready
  setTimeout(() => updateDashboardProgress(), 0)
  
  // Listen for progress updates to refresh dashboard immediately
  window.addEventListener('progressUpdated', () => {
    updateDashboardProgress()
    // Also update the metrics display by re-rendering key elements
    const metrics = dashboardViewModel.getMetrics()
    
    // Update study time
    const studyTimeEl = document.querySelector('[style*="text-shadow: 0 0 20px #00f5ff"]')
    if (studyTimeEl) {
      studyTimeEl.textContent = metrics.studyTimeFormatted
    }
  })
}

function updateDashboardProgress(): void {
  const progress = progressService.getProgress()
  
  getModulesInOrder().forEach(module => {
    const moduleProgress = progress.moduleProgress[module.id]
    const progressBar = document.getElementById(`dashboard-module-${module.id}-progress-bar`)
    const progressText = document.getElementById(`dashboard-module-${module.id}-progress-text`)
    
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
          
          // Update text color based on progress
          if (percentage > 0) {
            progressText.style.color = module.color
          }
        }
      }
    }
  })
}
