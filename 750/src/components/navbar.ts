export function renderNavbar(currentPage: string = ''): string {
  return `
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
              style="color: ${currentPage === 'home' ? '#00f5ff' : '#99ccff'}; text-shadow: 0 0 ${currentPage === 'home' ? '10px' : '5px'} #00f5ff; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
              onmouseover="this.style.textShadow='0 0 20px #00f5ff'"
              onmouseout="this.style.textShadow='0 0 ${currentPage === 'home' ? '10px' : '5px'} #00f5ff'"
              onclick="window.app.router.navigate('/')"
            >
              <span style="position: relative; z-index: 1;">&gt; HOME_</span>
              ${currentPage === 'home' ? '<div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 2px; background: #00f5ff; transform: scaleX(1); transition: transform 0.3s;"></div>' : ''}
            </button>
            <button 
              class="mono-font transition-all relative"
              style="color: ${currentPage === 'dashboard' ? '#00ff88' : '#99ccff'}; text-shadow: 0 0 ${currentPage === 'dashboard' ? '10px' : '5px'} #00ff88; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
              onmouseover="this.style.textShadow='0 0 20px #00ff88'"
              onmouseout="this.style.textShadow='0 0 ${currentPage === 'dashboard' ? '10px' : '5px'} #00ff88'"
              onclick="window.app.router.navigate('/dashboard')"
            >
              <span style="position: relative; z-index: 1;">&gt; DASHBOARD_</span>
              ${currentPage === 'dashboard' ? '<div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 2px; background: #00ff88; transform: scaleX(1); transition: transform 0.3s;"></div>' : ''}
            </button>
            <button 
              class="mono-font transition-all relative"
              style="color: ${currentPage === 'content' ? '#ffdd00' : '#99ccff'}; text-shadow: 0 0 ${currentPage === 'content' ? '10px' : '5px'} #ffdd00; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
              onmouseover="this.style.textShadow='0 0 20px #ffdd00'"
              onmouseout="this.style.textShadow='0 0 ${currentPage === 'content' ? '10px' : '5px'} #ffdd00'"
              onclick="window.app.router.navigate('/content')"
            >
              <span style="position: relative; z-index: 1;">&gt; CONTENT_</span>
              ${currentPage === 'content' ? '<div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 2px; background: #ffdd00; transform: scaleX(1); transition: transform 0.3s;"></div>' : ''}
            </button>
            <button 
              class="mono-font transition-all relative"
              style="color: ${currentPage === 'story' ? '#b300ff' : '#99ccff'}; text-shadow: 0 0 ${currentPage === 'story' ? '10px' : '5px'} #b300ff; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
              onmouseover="this.style.textShadow='0 0 20px #b300ff'"
              onmouseout="this.style.textShadow='0 0 ${currentPage === 'story' ? '10px' : '5px'} #b300ff'"
              onclick="window.app.router.navigate('/story')"
            >
              <span style="position: relative; z-index: 1;">&gt; INFILTRATE_</span>
              ${currentPage === 'story' ? '<div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 2px; background: #b300ff; transform: scaleX(1); transition: transform 0.3s;"></div>' : ''}
            </button>
          </div>
        </div>
      </div>
    </nav>
  `
}
