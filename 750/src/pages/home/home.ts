export function renderHomePage(): void {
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
                class="mono-font transition-all relative"
                style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
                onclick="window.app.router.navigate('/')"
              >
                <span style="position: relative; z-index: 1;">&gt; HOME_</span>
                <div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 2px; background: #00f5ff; transform: scaleX(1); transition: transform 0.3s;"></div>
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
                class="mono-font transition-all"
                style="color: #ff006e; text-shadow: 0 0 10px #ff006e; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
                onmouseover="this.style.textShadow='0 0 20px #ff006e'"
                onmouseout="this.style.textShadow='0 0 10px #ff006e'"
                onclick="window.app.router.navigate('/assessment')"
              >
                &gt; ASSESSMENT_
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Hero Section -->
      <div class="flex items-center justify-center min-h-[calc(100vh-5rem)] relative">
        <!-- Animated geometric shapes -->
        <div style="position: absolute; top: 10%; left: 5%; width: 100px; height: 100px; border: 2px solid rgba(0, 245, 255, 0.3); clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%); animation: hexagonPulse 8s ease-in-out infinite;"></div>
        <div style="position: absolute; bottom: 15%; right: 8%; width: 80px; height: 80px; border: 2px solid rgba(255, 0, 110, 0.3); transform: rotate(45deg); animation: hexagonPulse 6s ease-in-out infinite; animation-delay: 2s;"></div>
        <div style="position: absolute; top: 40%; right: 15%; width: 60px; height: 60px; border: 2px solid rgba(179, 0, 255, 0.3); border-radius: 50%; animation: hexagonPulse 7s ease-in-out infinite; animation-delay: 1s;"></div>
        
        <div class="text-center max-w-5xl mx-auto px-4 relative z-10">
          <div class="mb-12 mt-10">
            <!-- Status indicator -->
            <div class="inline-flex items-center gap-2 mb-8 px-6 py-3 rounded-full" style="background: rgba(0, 245, 255, 0.1); border: 1px solid #00f5ff; box-shadow: 0 0 20px rgba(0, 245, 255, 0.3);">
              <div style="width: 10px; height: 10px; border-radius: 50%; background: #00ff88; box-shadow: 0 0 10px #00ff88; animation: pulse 2s infinite;"></div>
              <span class="mono-font text-sm" style="color: #00f5ff; letter-spacing: 2px;">SYSTEM_STATUS: OPERATIONAL</span>
            </div>
            
            <h1 class="text-6xl md:text-7xl font-bold mb-6 cyber-font glitch-text" data-text="MASTER THE MEMENTO PROTOCOL" style="color: #00f5ff; text-shadow: 0 0 30px #00f5ff, 0 0 60px #00f5ff; letter-spacing: 6px; font-family: 'Orbitron', monospace; position: relative;">
              MASTER THE MEMENTO PROTOCOL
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
              style="background: rgba(255, 0, 110, 0.1); color: #ff006e; border: 2px solid #ff006e; box-shadow: 0 0 20px rgba(255, 0, 110, 0.4), inset 0 0 10px rgba(255, 0, 110, 0.1); letter-spacing: 3px; font-size: 16px;"
              onmouseover="this.style.background='rgba(255, 0, 110, 0.2)'; this.style.boxShadow='0 0 40px rgba(255, 0, 110, 0.7), inset 0 0 20px rgba(255, 0, 110, 0.2)'; this.style.transform='scale(1.05) translateY(-2px)'"
              onmouseout="this.style.background='rgba(255, 0, 110, 0.1)'; this.style.boxShadow='0 0 20px rgba(255, 0, 110, 0.4), inset 0 0 10px rgba(255, 0, 110, 0.1)'; this.style.transform='scale(1) translateY(0)'"
              onclick="window.app.router.navigate('/assessment')"
            >
              <span style="display: flex; align-items: center; justify-content: center; gap: 10px;">
                <span style="font-size: 20px;">◆</span> SKILL ASSESSMENT
              </span>
            </button>
          </div>
          
          <!-- Quick stats -->
          <div class="flex justify-center gap-8 mb-12">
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