import { renderNavbar } from '../../components/navbar'

export function renderHomePage(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
  app.innerHTML = `
    <div class="min-h-screen relative" style="position: relative; z-index: 2;">
      <!-- Navigation -->
      ${renderNavbar('home')}

      <!-- Hero Section -->
      <div class="min-h-[calc(100vh-5rem)] relative">
        <!-- Animated geometric shapes -->
        <div style="position: absolute; top: 10%; left: 5%; width: 100px; height: 100px; border: 2px solid rgba(0, 245, 255, 0.3); clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%); animation: hexagonPulse 8s ease-in-out infinite;"></div>
        <div style="position: absolute; bottom: 15%; right: 8%; width: 80px; height: 80px; border: 2px solid rgba(255, 0, 110, 0.3); transform: rotate(45deg); animation: hexagonPulse 6s ease-in-out infinite; animation-delay: 2s;"></div>
        <div style="position: absolute; top: 40%; right: 15%; width: 60px; height: 60px; border: 2px solid rgba(179, 0, 255, 0.3); border-radius: 50%; animation: hexagonPulse 7s ease-in-out infinite; animation-delay: 1s;"></div>
        
        <div class="max-w-7xl mx-auto px-4 py-12 relative z-10">
          <!-- Welcome Section -->
          <div class="mb-12 mt-6 rounded-lg p-8 cyber-corner relative" style="background: linear-gradient(135deg, rgba(0, 245, 255, 0.05), rgba(10, 14, 39, 0.9)); border: 2px solid #00f5ff; box-shadow: 0 0 30px rgba(0, 245, 255, 0.3), inset 0 0 30px rgba(0, 245, 255, 0.05);">
            <div style="position: absolute; top: -2px; right: -2px; width: 30px; height: 30px; border-top: 3px solid #00f5ff; border-right: 3px solid #00f5ff;"></div>
            <div style="position: absolute; bottom: -2px; left: -2px; width: 30px; height: 30px; border-bottom: 3px solid #ff006e; border-left: 3px solid #ff006e;"></div>
            
            <div class="flex items-start justify-between flex-wrap gap-6">
              <div class="flex-1 min-w-[300px]">
                <div class="flex items-center gap-3 mb-4">
                  <div style="width: 12px; height: 12px; border-radius: 50%; background: #00ff88; box-shadow: 0 0 15px #00ff88; animation: pulse 2s infinite;"></div>
                  <span class="mono-font text-sm" style="color: #00f5ff; letter-spacing: 2px;">SYSTEM_STATUS: OPERATIONAL</span>
                </div>
                <h2 class="text-3xl md:text-4xl font-bold mb-4 cyber-font" style="color: #ffffff; letter-spacing: 2px;">
                  Welcome back, <span style="color: #00f5ff; text-shadow: 0 0 20px #00f5ff;">Agent</span>
                </h2>
                <p class="text-base mono-font mb-6" style="color: #99ccff; line-height: 1.8;">
                  New learning modules are available. <span style="color: #ffdd00;">Continue your training</span> to master the Memento Pattern through our interactive simulation.
                </p>
                <button 
                  class="holo-button cyber-font"
                  style="background: linear-gradient(135deg, rgba(0, 245, 255, 0.2), rgba(179, 0, 255, 0.2)); color: white; border: 2px solid #00f5ff; box-shadow: 0 0 20px rgba(0, 245, 255, 0.5); letter-spacing: 2px; font-size: 14px; padding: 10px 24px;"
                  onmouseover="this.style.boxShadow='0 0 40px rgba(0, 245, 255, 0.8)'; this.style.transform='translateY(-2px)'"
                  onmouseout="this.style.boxShadow='0 0 20px rgba(0, 245, 255, 0.5)'; this.style.transform='translateY(0)'"
                  onclick="window.app.router.navigate('/content')"
                >
                  VIEW_MODULES &gt;
                </button>
              </div>
              <div class="w-48">
                <div class="text-right">
                  <div class="text-sm mono-font mb-2" style="color: #666;">TODAY</div>
                  <div class="text-2xl font-bold cyber-font mb-1" style="color: #00f5ff; text-shadow: 0 0 15px #00f5ff;">13 Nov 2025</div>
                  <div class="text-sm mono-font" style="color: #666;">Friday</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Main Hero Content -->
          <div class="text-center mb-12">
            <h1 class="text-5xl md:text-7xl font-bold mb-6 cyber-font glitch-text" data-text="MASTER THE" style="color: #00f5ff; text-shadow: 0 0 30px #00f5ff, 0 0 60px #00f5ff; letter-spacing: 6px; font-family: 'Orbitron', monospace; position: relative;">
              MASTER THE
            </h1>
            <h1 class="text-5xl md:text-7xl font-bold mb-8 cyber-font" style="color: #ff006e; text-shadow: 0 0 30px #ff006e; letter-spacing: 6px; font-family: 'Orbitron', monospace;">
              MEMENTO PROTOCOL
            </h1>
            
            <p class="text-lg mb-8 leading-relaxed mono-font" style="color: #99ccff; text-shadow: 0 0 5px rgba(0, 245, 255, 0.3); max-width: 800px; margin: 0 auto;">
              Learn how the Memento pattern captures and restores encrypted states<br>
              without breaking security encapsulation. <span style="color: #ffdd00;">Experience real-world design patterns</span><br>
              through an immersive corporate infiltration simulator.
            </p>
          </div>
          <!-- Call to Action -->
          <div class="space-y-6 sm:space-y-0 sm:space-x-6 sm:flex sm:justify-center mb-12">
            <button 
              class="holo-button w-full sm:w-auto font-semibold py-4 px-12 transition-all duration-300 transform cyber-font group relative overflow-hidden"
              style="background: linear-gradient(135deg, rgba(0, 245, 255, 0.2), rgba(179, 0, 255, 0.2)); color: white; border: 2px solid #00f5ff; box-shadow: 0 0 30px rgba(0, 245, 255, 0.6), inset 0 0 20px rgba(0, 245, 255, 0.1); letter-spacing: 3px; font-size: 16px; position: relative;"
              onmouseover="this.style.boxShadow='0 0 50px rgba(0, 245, 255, 1), inset 0 0 30px rgba(0, 245, 255, 0.3)'; this.style.transform='scale(1.05) translateY(-2px)'; this.style.background='linear-gradient(135deg, rgba(0, 245, 255, 0.3), rgba(179, 0, 255, 0.3))'"
              onmouseout="this.style.boxShadow='0 0 30px rgba(0, 245, 255, 0.6), inset 0 0 20px rgba(0, 245, 255, 0.1)'; this.style.transform='scale(1) translateY(0)'; this.style.background='linear-gradient(135deg, rgba(0, 245, 255, 0.2), rgba(179, 0, 255, 0.2))'"
              onclick="window.app.router.navigate('/story')"
            >
              <span style="position: relative; z-index: 1; display: flex; align-items: center; justify-content: center; gap: 10px;">
                <span style="font-size: 20px;">▶</span> BEGIN INFILTRATION
              </span>
            </button>
            <button 
              class="holo-button w-full sm:w-auto font-semibold py-4 px-12 transition-all duration-300 cyber-font relative"
              style="background: rgba(255, 221, 0, 0.1); color: #ffdd00; border: 2px solid #ffdd00; box-shadow: 0 0 20px rgba(255, 221, 0, 0.4), inset 0 0 10px rgba(255, 221, 0, 0.1); letter-spacing: 3px; font-size: 16px;"
              onmouseover="this.style.background='rgba(255, 221, 0, 0.2)'; this.style.boxShadow='0 0 40px rgba(255, 221, 0, 0.7), inset 0 0 20px rgba(255, 221, 0, 0.2)'; this.style.transform='scale(1.05) translateY(-2px)'"
              onmouseout="this.style.background='rgba(255, 221, 0, 0.1)'; this.style.boxShadow='0 0 20px rgba(255, 221, 0, 0.4), inset 0 0 10px rgba(255, 221, 0, 0.1)'; this.style.transform='scale(1) translateY(0)'"
              onclick="window.app.router.navigate('/content')"
            >
              <span style="display: flex; align-items: center; justify-content: center; gap: 10px;">
                <span style="font-size: 20px;">◆</span> LEARN CONTENT
              </span>
            </button>
          </div>
          
          <!-- Quick stats -->
          <div class="flex justify-center gap-8 mb-16">
            <div class="text-center">
              <div class="text-3xl font-bold cyber-font" style="color: #00f5ff; text-shadow: 0 0 20px #00f5ff;">45+</div>
              <div class="text-sm mono-font" style="color: #666;">STORY NODES</div>
            </div>
            <div style="width: 2px; background: linear-gradient(180deg, transparent, #00f5ff, transparent);"></div>
            <div class="text-center">
              <div class="text-3xl font-bold cyber-font" style="color: #ff006e; text-shadow: 0 0 20px #ff006e;">12</div>
              <div class="text-sm mono-font" style="color: #666;">ENDINGS</div>
            </div>
            <div style="width: 2px; background: linear-gradient(180deg, transparent, #ff006e, transparent);"></div>
            <div class="text-center">
              <div class="text-3xl font-bold cyber-font" style="color: #b300ff; text-shadow: 0 0 20px #b300ff;">∞</div>
              <div class="text-sm mono-font" style="color: #666;">PATHS</div>
            </div>
          </div>

          <!-- Content Modules Preview -->
          <div class="mb-16">
            <div class="flex items-center justify-between mb-8">
              <h2 class="text-3xl font-bold cyber-font" style="color: #ffdd00; text-shadow: 0 0 20px #ffdd00; letter-spacing: 3px;">LEARNING_MODULES</h2>
              <button 
                class="mono-font text-sm"
                style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff; letter-spacing: 2px;"
                onmouseover="this.style.textShadow='0 0 20px #00f5ff'"
                onmouseout="this.style.textShadow='0 0 10px #00f5ff'"
                onclick="window.app.router.navigate('/content')"
              >
                VIEW_ALL &gt;
              </button>
            </div>
            
            <div class="grid md:grid-cols-3 gap-6">
              <!-- Module 1 -->
              <div class="rounded-lg p-6 cyber-corner relative cursor-pointer data-stream" 
                   style="background: linear-gradient(135deg, rgba(0, 245, 255, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #00f5ff; box-shadow: 0 0 20px rgba(0, 245, 255, 0.2); transition: all 0.3s;"
                   onmouseover="this.style.boxShadow='0 0 40px rgba(0, 245, 255, 0.5)'; this.style.transform='translateY(-4px)'"
                   onmouseout="this.style.boxShadow='0 0 20px rgba(0, 245, 255, 0.2)'; this.style.transform='translateY(0)'"
                   onclick="window.app.router.navigate('/content')">
                <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid #00f5ff; border-left: 2px solid #00f5ff;"></div>
                <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid #00f5ff; border-right: 2px solid #00f5ff;"></div>
                
                <div class="flex items-center gap-3 mb-4">
                  <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(0, 245, 255, 0.2); border: 2px solid #00f5ff; display: flex; align-items: center; justify-content: center; font-size: 20px;">📚</div>
                  <div>
                    <div class="text-xs mono-font" style="color: #666;">MODULE 1</div>
                    <div class="text-sm font-bold cyber-font" style="color: #00f5ff;">BASICS</div>
                  </div>
                </div>
                <h3 class="text-lg font-semibold mb-2" style="color: #ffffff;">Pattern Fundamentals</h3>
                <p class="text-sm mono-font mb-4" style="color: #99ccff;">Learn the core concepts of the Memento pattern and when to use it.</p>
                <div class="flex items-center gap-2">
                  <div style="flex: 1; height: 4px; background: rgba(0, 245, 255, 0.2); border-radius: 2px; overflow: hidden;">
                    <div style="width: 0%; height: 100%; background: #00f5ff; box-shadow: 0 0 10px #00f5ff;"></div>
                  </div>
                  <span class="text-xs mono-font" style="color: #666;">0%</span>
                </div>
              </div>

              <!-- Module 2 -->
              <div class="rounded-lg p-6 cyber-corner relative cursor-pointer data-stream" 
                   style="background: linear-gradient(135deg, rgba(179, 0, 255, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #b300ff; box-shadow: 0 0 20px rgba(179, 0, 255, 0.2); transition: all 0.3s;"
                   onmouseover="this.style.boxShadow='0 0 40px rgba(179, 0, 255, 0.5)'; this.style.transform='translateY(-4px)'"
                   onmouseout="this.style.boxShadow='0 0 20px rgba(179, 0, 255, 0.2)'; this.style.transform='translateY(0)'"
                   onclick="window.app.router.navigate('/content')">
                <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid #b300ff; border-left: 2px solid #b300ff;"></div>
                <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid #b300ff; border-right: 2px solid #b300ff;"></div>
                
                <div class="flex items-center gap-3 mb-4">
                  <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(179, 0, 255, 0.2); border: 2px solid #b300ff; display: flex; align-items: center; justify-content: center; font-size: 20px;">💻</div>
                  <div>
                    <div class="text-xs mono-font" style="color: #666;">MODULE 2</div>
                    <div class="text-sm font-bold cyber-font" style="color: #b300ff;">IMPLEMENTATION</div>
                  </div>
                </div>
                <h3 class="text-lg font-semibold mb-2" style="color: #ffffff;">Code Structure</h3>
                <p class="text-sm mono-font mb-4" style="color: #99ccff;">Implement the pattern with proper encapsulation and architecture.</p>
                <div class="flex items-center gap-2">
                  <div style="flex: 1; height: 4px; background: rgba(179, 0, 255, 0.2); border-radius: 2px; overflow: hidden;">
                    <div style="width: 0%; height: 100%; background: #b300ff; box-shadow: 0 0 10px #b300ff;"></div>
                  </div>
                  <span class="text-xs mono-font" style="color: #666;">0%</span>
                </div>
              </div>

              <!-- Module 3 -->
              <div class="rounded-lg p-6 cyber-corner relative cursor-pointer data-stream" 
                   style="background: linear-gradient(135deg, rgba(255, 221, 0, 0.1), rgba(10, 14, 39, 0.9)); border: 2px solid #ffdd00; box-shadow: 0 0 20px rgba(255, 221, 0, 0.2); transition: all 0.3s;"
                   onmouseover="this.style.boxShadow='0 0 40px rgba(255, 221, 0, 0.5)'; this.style.transform='translateY(-4px)'"
                   onmouseout="this.style.boxShadow='0 0 20px rgba(255, 221, 0, 0.2)'; this.style.transform='translateY(0)'"
                   onclick="window.app.router.navigate('/content')">
                <div style="position: absolute; top: -2px; left: -2px; width: 20px; height: 20px; border-top: 2px solid #ffdd00; border-left: 2px solid #ffdd00;"></div>
                <div style="position: absolute; bottom: -2px; right: -2px; width: 20px; height: 20px; border-bottom: 2px solid #ffdd00; border-right: 2px solid #ffdd00;"></div>
                
                <div class="flex items-center gap-3 mb-4">
                  <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(255, 221, 0, 0.2); border: 2px solid #ffdd00; display: flex; align-items: center; justify-content: center; font-size: 20px;">🎯</div>
                  <div>
                    <div class="text-xs mono-font" style="color: #666;">MODULE 3</div>
                    <div class="text-sm font-bold cyber-font" style="color: #ffdd00;">APPLICATIONS</div>
                  </div>
                </div>
                <h3 class="text-lg font-semibold mb-2" style="color: #ffffff;">Real-World Use Cases</h3>
                <p class="text-sm mono-font mb-4" style="color: #99ccff;">Explore practical applications in modern software development.</p>
                <div class="flex items-center gap-2">
                  <div style="flex: 1; height: 4px; background: rgba(255, 221, 0, 0.2); border-radius: 2px; overflow: hidden;">
                    <div style="width: 0%; height: 100%; background: #ffdd00; box-shadow: 0 0 10px #ffdd00;"></div>
                  </div>
                  <span class="text-xs mono-font" style="color: #666;">0%</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Learning Objectives -->
          <div class="mt-20 rounded-lg p-10 cyber-corner data-stream relative" style="background: linear-gradient(135deg, rgba(10, 14, 39, 0.8), rgba(26, 31, 58, 0.8)); border: 2px solid #ff006e; border-left: 6px solid #ff006e; box-shadow: 0 0 40px rgba(255, 0, 110, 0.3), inset 0 0 40px rgba(255, 0, 110, 0.05);">
            <!-- Corner decorations -->
            <div style="position: absolute; top: -2px; right: -2px; width: 30px; height: 30px; border-top: 3px solid #00f5ff; border-right: 3px solid #00f5ff;"></div>
            <div style="position: absolute; bottom: -2px; left: -2px; width: 30px; height: 30px; border-bottom: 3px solid #b300ff; border-left: 3px solid #b300ff;"></div>
            
            <div class="flex items-center gap-4 mb-8">
              <h2 class="text-3xl font-bold cyber-font" style="color: #ff006e; text-shadow: 0 0 20px #ff006e; letter-spacing: 3px;">MISSION OBJECTIVES</h2>
            </div>
            
            <div class="grid md:grid-cols-2 gap-8 text-left">
              <div class="relative p-6 rounded-lg" style="background: rgba(0, 245, 255, 0.05); border: 1px solid rgba(0, 245, 255, 0.3); border-left: 4px solid #00f5ff; box-shadow: inset 0 0 20px rgba(0, 245, 255, 0.1);">
                <div class="flex items-center gap-3 mb-4">
                  <h3 class="text-xl font-semibold cyber-font" style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff; letter-spacing: 2px;">PROTOCOL MASTERY</h3>
                </div>
                <ul class="space-y-3 mono-font" style="color: #cccccc;">
                  <li class="flex items-start gap-3">
                    <span style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff; font-size: 18px;">▸</span>
                    <span>Capture <span style="color: #00ff88; text-shadow: 0 0 5px #00ff88;">encrypted object states</span> safely</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff; font-size: 18px;">▸</span>
                    <span>Implement <span style="color: #00ff88; text-shadow: 0 0 5px #00ff88;">unbreakable encapsulation</span></span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff; font-size: 18px;">▸</span>
                    <span>Manage <span style="color: #00ff88; text-shadow: 0 0 5px #00ff88;">state history</span> like a pro</span>
                  </li>
                </ul>
              </div>
              
              <div class="relative p-6 rounded-lg" style="background: rgba(179, 0, 255, 0.05); border: 1px solid rgba(179, 0, 255, 0.3); border-left: 4px solid #b300ff; box-shadow: inset 0 0 20px rgba(179, 0, 255, 0.1);">
                <div class="flex items-center gap-3 mb-4">
                  <h3 class="text-xl font-semibold cyber-font" style="color: #b300ff; text-shadow: 0 0 10px #b300ff; letter-spacing: 2px;">REAL-WORLD APPS</h3>
                </div>
                <ul class="space-y-3 mono-font" style="color: #cccccc;">
                  <li class="flex items-start gap-3">
                    <span style="color: #b300ff; text-shadow: 0 0 10px #b300ff; font-size: 18px;">▸</span>
                    <span><span style="color: #ffdd00; text-shadow: 0 0 5px #ffdd00;">Undo/Redo</span> functionality</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span style="color: #b300ff; text-shadow: 0 0 10px #b300ff; font-size: 18px;">▸</span>
                    <span><span style="color: #ffdd00; text-shadow: 0 0 5px #ffdd00;">Save/Load</span> mission states</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span style="color: #b300ff; text-shadow: 0 0 10px #b300ff; font-size: 18px;">▸</span>
                    <span><span style="color: #ffdd00; text-shadow: 0 0 5px #ffdd00;">Transaction rollback</span> protocols</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <!-- Pattern architecture diagram hint -->
            <div class="mt-8 p-6 rounded-lg" style="background: rgba(255, 221, 0, 0.05); border: 1px dashed #ffdd00; border-radius: 0;">
              <div class="flex items-center gap-3 mb-3">
                <span class="cyber-font text-sm" style="color: #ffdd00; text-shadow: 0 0 10px #ffdd00; letter-spacing: 2px;">ARCHITECTURE_PATTERN</span>
              </div>
              <p class="text-sm mono-font" style="color: #ffdd00; line-height: 1.8;">
                <span style="color: #00f5ff;">ORIGINATOR</span> (StoryEngine) creates <span style="color: #ff006e;">MEMENTOS</span> (Checkpoints) → 
                <span style="color: #b300ff;">CARETAKER</span> (HistoryList) stores them without access to internal data → 
                Perfect for creating <span style="color: #00ff88;">BACKDOOR ACCESS</span> to "deleted" corporate archives
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
}