import { renderNavbar } from '../../components/navbar'

export function renderDashboardPage(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
  // Mock data - in a real app, this would come from a user profile/database
  const userData = {
    name: 'Agent Stella Walton',
    role: 'Infiltration Specialist',
    level: 'B1',
    joinDate: 'Dec 2024',
    completedModules: 0,
    totalModules: 3,
    storyProgress: 0,
    achievements: 0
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
                <div class="text-2xl font-bold cyber-font mb-1" style="color: #00f5ff; text-shadow: 0 0 15px #00f5ff;">${userData.completedModules}</div>
                <div class="text-xs mono-font" style="color: #666;">COMPLETED</div>
              </div>
              <div style="width: 1px; background: linear-gradient(180deg, transparent, #00f5ff, transparent);"></div>
              <div class="text-center">
                <div class="text-2xl font-bold cyber-font mb-1" style="color: #ffdd00; text-shadow: 0 0 15px #ffdd00;">${userData.storyProgress}%</div>
                <div class="text-xs mono-font" style="color: #666;">STORY PROGRESS</div>
              </div>
              <div style="width: 1px; background: linear-gradient(180deg, transparent, #ffdd00, transparent);"></div>
              <div class="text-center">
                <div class="text-2xl font-bold cyber-font mb-1" style="color: #ff006e; text-shadow: 0 0 15px #ff006e;">${userData.achievements}</div>
                <div class="text-xs mono-font" style="color: #666;">ACHIEVEMENTS</div>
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
                <!-- Course 1: Pattern Fundamentals -->
                <div class="rounded-lg p-6 cyber-corner relative cursor-pointer data-stream" 
                     style="background: linear-gradient(135deg, rgba(0, 245, 255, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #00f5ff; box-shadow: 0 0 20px rgba(0, 245, 255, 0.2); transition: all 0.3s;"
                     onmouseover="this.style.boxShadow='0 0 40px rgba(0, 245, 255, 0.4)'; this.style.transform='translateX(4px)'"
                     onmouseout="this.style.boxShadow='0 0 20px rgba(0, 245, 255, 0.2)'; this.style.transform='translateX(0)'"
                     onclick="window.app.router.navigate('/content?module=1')">
                  <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid #00f5ff; border-left: 2px solid #00f5ff;"></div>
                  <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid #00f5ff; border-right: 2px solid #00f5ff;"></div>
                  
                  <div class="flex items-start gap-4">
                    <div style="width: 60px; height: 60px; border-radius: 12px; background: rgba(0, 245, 255, 0.2); border: 2px solid #00f5ff; display: flex; align-items: center; justify-content: center; font-size: 28px; flex-shrink: 0;">📚</div>
                    <div class="flex-1">
                      <div class="flex items-center gap-3 mb-2">
                        <h3 class="text-xl font-bold" style="color: #ffffff;">Pattern Fundamentals</h3>
                        <span class="text-xs mono-font px-2 py-1 rounded" style="background: rgba(0, 255, 136, 0.2); color: #00ff88; border: 1px solid #00ff88;">IN_PROGRESS</span>
                      </div>
                      <p class="text-sm mono-font mb-3" style="color: #99ccff;">Learn the core concepts of the Memento pattern</p>
                      <div class="flex items-center gap-3">
                        <div class="flex items-center gap-2 flex-1">
                          <div style="flex: 1; height: 6px; background: rgba(0, 245, 255, 0.2); border-radius: 3px; overflow: hidden;">
                            <div style="width: 0%; height: 100%; background: linear-gradient(90deg, #00f5ff, #00ff88); box-shadow: 0 0 10px #00f5ff;"></div>
                          </div>
                          <span class="text-xs mono-font" style="color: #00f5ff;">0%</span>
                        </div>
                        <button class="text-xs mono-font px-3 py-1" style="color: #00f5ff; border: 1px solid #00f5ff; border-radius: 4px;">CONTINUE &gt;</button>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Course 2: Code Implementation -->
                <div class="rounded-lg p-6 cyber-corner relative cursor-pointer data-stream" 
                     style="background: linear-gradient(135deg, rgba(179, 0, 255, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #b300ff; box-shadow: 0 0 20px rgba(179, 0, 255, 0.2); transition: all 0.3s;"
                     onmouseover="this.style.boxShadow='0 0 40px rgba(179, 0, 255, 0.4)'; this.style.transform='translateX(4px)'"
                     onmouseout="this.style.boxShadow='0 0 20px rgba(179, 0, 255, 0.2)'; this.style.transform='translateX(0)'"
                     onclick="window.app.router.navigate('/content?module=2')">
                  <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid #b300ff; border-left: 2px solid #b300ff;"></div>
                  <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid #b300ff; border-right: 2px solid #b300ff;"></div>
                  
                  <div class="flex items-start gap-4">
                    <div style="width: 60px; height: 60px; border-radius: 12px; background: rgba(179, 0, 255, 0.2); border: 2px solid #b300ff; display: flex; align-items: center; justify-content: center; font-size: 28px; flex-shrink: 0;">💻</div>
                    <div class="flex-1">
                      <div class="flex items-center gap-3 mb-2">
                        <h3 class="text-xl font-bold" style="color: #ffffff;">Code Structure</h3>
                        <span class="text-xs mono-font px-2 py-1 rounded" style="background: rgba(0, 255, 136, 0.2); color: #00ff88; border: 1px solid #00ff88;">AVAILABLE</span>
                      </div>
                      <p class="text-sm mono-font mb-3" style="color: #99ccff;">Implement the pattern with proper encapsulation</p>
                      <div class="flex items-center gap-3">
                        <div class="flex items-center gap-2 flex-1">
                          <div style="flex: 1; height: 6px; background: rgba(179, 0, 255, 0.2); border-radius: 3px; overflow: hidden;">
                            <div style="width: 0%; height: 100%; background: linear-gradient(90deg, #b300ff, #ff006e); box-shadow: 0 0 10px #b300ff;"></div>
                          </div>
                          <span class="text-xs mono-font" style="color: #666;">0%</span>
                        </div>
                        <button class="text-xs mono-font px-3 py-1" style="color: #666; border: 1px solid #666; border-radius: 4px;">START &gt;</button>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Course 3: Real-World Applications -->
                <div class="rounded-lg p-6 cyber-corner relative cursor-pointer data-stream" 
                     style="background: linear-gradient(135deg, rgba(255, 221, 0, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #ffdd00; box-shadow: 0 0 20px rgba(255, 221, 0, 0.2); transition: all 0.3s;"
                     onmouseover="this.style.boxShadow='0 0 40px rgba(255, 221, 0, 0.4)'; this.style.transform='translateX(4px)'"
                     onmouseout="this.style.boxShadow='0 0 20px rgba(255, 221, 0, 0.2)'; this.style.transform='translateX(0)'"
                     onclick="window.app.router.navigate('/content?module=3')">
                  <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid #ffdd00; border-left: 2px solid #ffdd00;"></div>
                  <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid #ffdd00; border-right: 2px solid #ffdd00;"></div>
                  
                  <div class="flex items-start gap-4">
                    <div style="width: 60px; height: 60px; border-radius: 12px; background: rgba(255, 221, 0, 0.2); border: 2px solid #ffdd00; display: flex; align-items: center; justify-content: center; font-size: 28px; flex-shrink: 0;">🎯</div>
                    <div class="flex-1">
                      <div class="flex items-center gap-3 mb-2">
                        <h3 class="text-xl font-bold" style="color: #ffffff;">Real-World Use Cases</h3>
                        <span class="text-xs mono-font px-2 py-1 rounded" style="background: rgba(0, 255, 136, 0.2); color: #00ff88; border: 1px solid #00ff88;">AVAILABLE</span>
                      </div>
                      <p class="text-sm mono-font mb-3" style="color: #99ccff;">Explore practical applications in software development</p>
                      <div class="flex items-center gap-3">
                        <div class="flex items-center gap-2 flex-1">
                          <div style="flex: 1; height: 6px; background: rgba(255, 221, 0, 0.2); border-radius: 3px; overflow: hidden;">
                            <div style="width: 0%; height: 100%; background: linear-gradient(90deg, #ffdd00, #ff6600); box-shadow: 0 0 10px #ffdd00;"></div>
                          </div>
                          <span class="text-xs mono-font" style="color: #666;">0%</span>
                        </div>
                        <button class="text-xs mono-font px-3 py-1" style="color: #ffdd00; border: 1px solid #ffdd00; border-radius: 4px;">START &gt;</button>
                      </div>
                    </div>
                  </div>
                </div>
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
                  <div class="text-3xl font-bold cyber-font mb-1" style="color: #00f5ff; text-shadow: 0 0 20px #00f5ff;">0</div>
                  <div class="text-xs mono-font" style="color: #99ccff;">TOTAL STUDY TIME</div>
                  <div class="text-xs mono-font mt-1" style="color: #666;">minutes</div>
                </div>
                
                <div class="grid grid-cols-2 gap-3">
                  <div class="text-center p-3 rounded" style="background: rgba(179, 0, 255, 0.1); border: 1px solid rgba(179, 0, 255, 0.3);">
                    <div class="text-2xl font-bold cyber-font mb-1" style="color: #b300ff; text-shadow: 0 0 15px #b300ff;">0</div>
                    <div class="text-xs mono-font" style="color: #99ccff;">Lessons</div>
                  </div>
                  <div class="text-center p-3 rounded" style="background: rgba(255, 221, 0, 0.1); border: 1px solid rgba(255, 221, 0, 0.3);">
                    <div class="text-2xl font-bold cyber-font mb-1" style="color: #ffdd00; text-shadow: 0 0 15px #ffdd00;">0</div>
                    <div class="text-xs mono-font" style="color: #99ccff;">Exercises</div>
                  </div>
                </div>
                
                <div class="p-3 rounded" style="background: rgba(0, 255, 136, 0.1); border: 1px solid rgba(0, 255, 136, 0.3);">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-xs mono-font" style="color: #99ccff;">Average Score</span>
                    <span class="text-lg font-bold cyber-font" style="color: #00ff88; text-shadow: 0 0 10px #00ff88;">N/A</span>
                  </div>
                  <div style="height: 6px; background: rgba(0, 255, 136, 0.2); border-radius: 3px; overflow: hidden;">
                    <div style="width: 0%; height: 100%; background: linear-gradient(90deg, #00ff88, #00f5ff); box-shadow: 0 0 10px #00ff88;"></div>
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
                <div class="text-5xl font-bold cyber-font mb-2" style="color: #ff006e; text-shadow: 0 0 25px #ff006e;">0</div>
                <div class="text-sm mono-font" style="color: #99ccff;">DAYS IN A ROW</div>
              </div>
              
              <div class="space-y-3">
                <div class="flex items-center justify-between p-2 rounded" style="background: rgba(255, 0, 110, 0.1);">
                  <span class="text-xs mono-font" style="color: #99ccff;">Longest Streak</span>
                  <span class="text-sm font-bold cyber-font" style="color: #ff006e;">0 days</span>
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

            <!-- Learning Statistics -->
            <div class="rounded-lg p-6 cyber-corner relative" style="background: linear-gradient(135deg, rgba(0, 255, 136, 0.05), rgba(10, 14, 39, 0.9)); border: 2px solid #00ff88; box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);">
              <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid #00ff88; border-left: 2px solid #00ff88;"></div>
              <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid #00ff88; border-right: 2px solid #00ff88;"></div>
              
              <h3 class="text-lg font-bold cyber-font mb-4" style="color: #00ff88; letter-spacing: 2px;">STATISTICS</h3>
              
              <div class="space-y-4">
                <div>
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-sm mono-font" style="color: #99ccff;">Module Progress</span>
                    <span class="text-sm mono-font" style="color: #00ff88;">0/3</span>
                  </div>
                  <div style="height: 8px; background: rgba(0, 255, 136, 0.2); border-radius: 4px; overflow: hidden;">
                    <div style="width: 0%; height: 100%; background: linear-gradient(90deg, #00ff88, #00f5ff); box-shadow: 0 0 10px #00ff88;"></div>
                  </div>
                </div>
                
                <div>
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-sm mono-font" style="color: #99ccff;">Story Completion</span>
                    <span class="text-sm mono-font" style="color: #ffdd00;">0%</span>
                  </div>
                  <div style="height: 8px; background: rgba(255, 221, 0, 0.2); border-radius: 4px; overflow: hidden;">
                    <div style="width: 0%; height: 100%; background: linear-gradient(90deg, #ffdd00, #ff6600); box-shadow: 0 0 10px #ffdd00;"></div>
                  </div>
                </div>
                
                <div>
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-sm mono-font" style="color: #99cccc;">Quizzes Passed</span>
                    <span class="text-sm mono-font" style="color: #ff006e;">0/9</span>
                  </div>
                  <div style="height: 8px; background: rgba(255, 0, 110, 0.2); border-radius: 4px; overflow: hidden;">
                    <div style="width: 0%; height: 100%; background: linear-gradient(90deg, #ff006e, #b300ff); box-shadow: 0 0 10px #ff006e;"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
}
