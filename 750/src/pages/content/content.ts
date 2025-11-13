import { renderNavbar } from '../../components/navbar'

export function renderContentPage(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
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
                  <span class="text-sm mono-font px-3 py-1 rounded" style="background: rgba(102, 102, 102, 0.2); color: #666; border: 1px solid #666;">LOCKED</span>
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

            <div class="bg-gray-700/30 rounded-lg p-4 mb-6 opacity-60">
              <div class="flex items-center gap-3 mb-2">
                <span style="font-size: 24px;">🔒</span>
                <span class="font-semibold" style="color: #666;">Complete Module 1 to unlock</span>
              </div>
              <p class="text-sm mono-font" style="color: #666;">This module contains hands-on coding exercises and implementation challenges.</p>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="text-sm mono-font" style="color: #666;">DURATION:</span>
                <span class="text-sm mono-font" style="color: #666;">~25 minutes</span>
              </div>
              <button 
                class="holo-button cyber-font"
                style="background: rgba(102, 102, 102, 0.1); color: #666; border: 2px solid #666; padding: 12px 28px; font-size: 14px; letter-spacing: 2px; opacity: 0.5; cursor: not-allowed;"
                disabled
              >
                🔒 LOCKED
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
                  <span class="text-sm mono-font px-3 py-1 rounded" style="background: rgba(102, 102, 102, 0.2); color: #666; border: 1px solid #666;">LOCKED</span>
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

            <div class="bg-gray-700/30 rounded-lg p-4 mb-6 opacity-60">
              <div class="flex items-center gap-3 mb-2">
                <span style="font-size: 24px;">🔒</span>
                <span class="font-semibold" style="color: #666;">Complete Module 2 to unlock</span>
              </div>
              <p class="text-sm mono-font" style="color: #666;">This module features real-world case studies and practical implementation scenarios.</p>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="text-sm mono-font" style="color: #666;">DURATION:</span>
                <span class="text-sm mono-font" style="color: #666;">~20 minutes</span>
              </div>
              <button 
                class="holo-button cyber-font"
                style="background: rgba(102, 102, 102, 0.1); color: #666; border: 2px solid #666; padding: 12px 28px; font-size: 14px; letter-spacing: 2px; opacity: 0.5; cursor: not-allowed;"
                disabled
              >
                🔒 LOCKED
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
    alert(`Module ${moduleNumber} content would open here. This would include:\n- Interactive lessons\n- Code examples\n- Practice exercises\n- Quiz questions (MCQ, fill-in-the-blank, etc.)`)
  }
}
