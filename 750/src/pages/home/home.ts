export function renderHomePage(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
  app.innerHTML = `
    <div class="min-h-screen" style="background: linear-gradient(135deg, #050714 0%, #0a0e27 50%, #0d1128 100%);">
      <!-- Navigation -->
      <nav style="background: rgba(10, 14, 39, 0.9); backdrop-filter: blur(10px); border-bottom: 1px solid #00f5ff; box-shadow: 0 0 20px rgba(0, 245, 255, 0.3);">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-bold cyber-font neon-text-cyan" style="letter-spacing: 3px;">CYBERPUNK SPY // MEMENTO PROTOCOL</h1>
            </div>
            <div class="flex items-center space-x-4">
              <button 
                class="mono-font transition-colors"
                style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff;"
                onclick="window.app.router.navigate('/')"
              >
                &gt; HOME_
              </button>
              <button 
                class="mono-font transition-colors"
                style="color: #b300ff; text-shadow: 0 0 10px #b300ff;"
                onmouseover="this.style.color='#ff006e'; this.style.textShadow='0 0 10px #ff006e'"
                onmouseout="this.style.color='#b300ff'; this.style.textShadow='0 0 10px #b300ff'"
                onclick="window.app.router.navigate('/story')"
              >
                &gt; INFILTRATE_
              </button>
              <button 
                class="mono-font transition-colors"
                style="color: #ff006e; text-shadow: 0 0 10px #ff006e;"
                onclick="window.app.router.navigate('/assessment')"
              >
                &gt; ASSESSMENT_
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Hero Section -->
      <div class="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <div class="text-center max-w-4xl mx-auto px-4">
          <div class="mb-8">
            <div class="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6" style="background: rgba(0, 245, 255, 0.1); border: 2px solid #00f5ff; box-shadow: 0 0 30px rgba(0, 245, 255, 0.5);">
              <svg class="w-10 h-10" style="color: #00f5ff; filter: drop-shadow(0 0 5px #00f5ff);" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
              </svg>
            </div>
            <h1 class="text-5xl md:text-6xl font-bold mb-6 cyber-font" style="color: #00f5ff; text-shadow: 0 0 20px #00f5ff; letter-spacing: 4px;">
              MASTER THE 
              <span class="neon-text-pink" style="display: block; margin-top: 10px;">MEMENTO PROTOCOL</span>
            </h1>
            <p class="text-xl mb-8 leading-relaxed mono-font" style="color: #cccccc; text-shadow: 0 0 5px rgba(0, 245, 255, 0.3);">
              Corporate espionage. Extract classified archives. Escape undetected.<br>
              Learn how the Memento pattern captures and restores encrypted states<br>
              without breaking security encapsulation.
            </p>
          </div>

          <!-- Pattern Overview Cards -->
          <div class="grid md:grid-cols-3 gap-6 mb-12">
            <div class="backdrop-blur-sm rounded-lg p-6" style="background: rgba(0, 245, 255, 0.05); border: 1px solid #00f5ff; border-left: 4px solid #00f5ff; box-shadow: 0 0 15px rgba(0, 245, 255, 0.2);">
              <div class="text-2xl font-bold mb-2 cyber-font" style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff; letter-spacing: 2px;">ORIGINATOR</div>
              <div class="text-sm mono-font" style="color: #cccccc;">
                <strong style="color: #ffdd00;">StoryEngine</strong> - Manages mission state (phase, equipment, decisions)
              </div>
            </div>
            <div class="backdrop-blur-sm rounded-lg p-6" style="background: rgba(179, 0, 255, 0.05); border: 1px solid #b300ff; border-left: 4px solid #b300ff; box-shadow: 0 0 15px rgba(179, 0, 255, 0.2);">
              <div class="text-2xl font-bold mb-2 cyber-font" style="color: #b300ff; text-shadow: 0 0 10px #b300ff; letter-spacing: 2px;">MEMENTO</div>
              <div class="text-sm mono-font" style="color: #cccccc;">
                <strong style="color: #ffdd00;">StoryCheckpoint</strong> - Encrypted data snapshots with no external access
              </div>
            </div>
            <div class="backdrop-blur-sm rounded-lg p-6" style="background: rgba(0, 255, 100, 0.05); border: 1px solid #00ff64; border-left: 4px solid #00ff64; box-shadow: 0 0 15px rgba(0, 255, 100, 0.2);">
              <div class="text-2xl font-bold mb-2 cyber-font" style="color: #00ff64; text-shadow: 0 0 10px #00ff64; letter-spacing: 2px;">CARETAKER</div>
              <div class="text-sm mono-font" style="color: #cccccc;">
                <strong style="color: #ffdd00;">HistoryList</strong> - Stores snapshots without decryption access
              </div>
            </div>
          </div>

          <!-- Call to Action -->
          <div class="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <button 
              class="w-full sm:w-auto font-semibold py-3 px-8 transition-all duration-200 transform cyber-font"
              style="background: linear-gradient(135deg, #00f5ff, #b300ff); color: white; border: 1px solid #00f5ff; box-shadow: 0 0 20px rgba(0, 245, 255, 0.5); letter-spacing: 2px;"
              onmouseover="this.style.boxShadow='0 0 30px rgba(0, 245, 255, 0.8)'; this.style.transform='scale(1.05)'"
              onmouseout="this.style.boxShadow='0 0 20px rgba(0, 245, 255, 0.5)'; this.style.transform='scale(1)'"
              onclick="window.app.router.navigate('/story')"
            >
              BEGIN INFILTRATION
            </button>
            <button 
              class="w-full sm:w-auto font-semibold py-3 px-8 transition-all duration-200 cyber-font"
              style="background: rgba(255, 0, 110, 0.1); color: #ff006e; border: 1px solid #ff006e; box-shadow: 0 0 15px rgba(255, 0, 110, 0.3); letter-spacing: 2px;"
              onmouseover="this.style.background='rgba(255, 0, 110, 0.2)'; this.style.boxShadow='0 0 25px rgba(255, 0, 110, 0.5)'"
              onmouseout="this.style.background='rgba(255, 0, 110, 0.1)'; this.style.boxShadow='0 0 15px rgba(255, 0, 110, 0.3)'"
              onclick="window.app.router.navigate('/assessment')"
            >
              SKILL ASSESSMENT
            </button>
          </div>

          <!-- Learning Objectives -->
          <div class="mt-16 rounded-lg p-8" style="background: rgba(10, 14, 39, 0.6); border: 1px solid #ff006e; border-left: 4px solid #ff006e; box-shadow: 0 0 20px rgba(255, 0, 110, 0.2);">
            <h2 class="text-2xl font-bold mb-6 cyber-font" style="color: #ff006e; text-shadow: 0 0 10px #ff006e; letter-spacing: 2px;">MISSION OBJECTIVES</h2>
            <div class="grid md:grid-cols-2 gap-6 text-left">
              <div>
                <h3 class="text-lg font-semibold mb-2 cyber-font" style="color: #00f5ff; text-shadow: 0 0 5px #00f5ff;">PROTOCOL MASTERY</h3>
                <ul class="space-y-2 mono-font" style="color: #cccccc;">
                  <li style="color: #00f5ff;">▸ Capture encrypted object states safely</li>
                  <li style="color: #00f5ff;">▸ Implement unbreakable encapsulation</li>
                  <li style="color: #00f5ff;">▸ Manage state history like a pro</li>
                </ul>
              </div>
              <div>
                <h3 class="text-lg font-semibold mb-2 cyber-font" style="color: #b300ff; text-shadow: 0 0 5px #b300ff;">REAL-WORLD APPLICATIONS</h3>
                <ul class="space-y-2 mono-font" style="color: #cccccc;">
                  <li style="color: #b300ff;">▸ Undo/Redo functionality</li>
                  <li style="color: #b300ff;">▸ Save/Load mission states</li>
                  <li style="color: #b300ff;">▸ Transaction rollback protocols</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
}