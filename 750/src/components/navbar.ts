import { initMobileMenu } from './shared'

export function renderNavbar(currentPage: string = ''): string {
  // Initialize mobile menu after a short delay to ensure DOM is ready
  setTimeout(() => initMobileMenu(), 0)
  return `
    <nav class="cyber-corner" style="background: rgba(10, 14, 39, 0.95); backdrop-filter: blur(20px); border-bottom: 2px solid #00f5ff; box-shadow: 0 0 30px rgba(0, 245, 255, 0.4), 0 5px 20px rgba(0, 0, 0, 0.5); position: relative; z-index: 1000;">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-20">
          <!-- Logo -->
          <div class="flex items-center">
            <div style="position: relative;">
              <h1 class="text-2xl font-bold cyber-font neon-text-cyan" style="letter-spacing: 4px; font-family: 'Electrolize', sans-serif;">
                <span style="color: #00f5ff; text-shadow: 0 0 10px #00f5ff, 0 0 20px #00f5ff, 0 0 30px #00f5ff;">⬢</span> 
                GREYCORE INFILTRATION 
              </h1>
              <div style="position: absolute; bottom: -5px; left: 0; width: 100%; height: 2px; background: linear-gradient(90deg, #00f5ff, #ff006e); opacity: 0.5;"></div>
            </div>
          </div>
          
          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center space-x-6">
            <button 
              class="mono-font transition-all relative nav-link"
              style="color: ${currentPage === 'home' ? '#00f5ff' : '#99ccff'}; text-shadow: 0 0 ${currentPage === 'home' ? '10px' : '5px'} #00f5ff; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
              onmouseover="this.style.textShadow='0 0 20px #00f5ff'"
              onmouseout="this.style.textShadow='0 0 ${currentPage === 'home' ? '10px' : '5px'} #00f5ff'"
              onclick="window.app.router.navigate('/')"
            >
              <span style="position: relative; z-index: 1;">&gt; HOME_</span>
              ${currentPage === 'home' ? '<div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 2px; background: #00f5ff; transform: scaleX(1); transition: transform 0.3s;"></div>' : ''}
            </button>
            <button 
              class="mono-font transition-all relative nav-link"
              style="color: ${currentPage === 'dashboard' ? '#00ff88' : '#99ccff'}; text-shadow: 0 0 ${currentPage === 'dashboard' ? '10px' : '5px'} #00ff88; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
              onmouseover="this.style.textShadow='0 0 20px #00ff88'"
              onmouseout="this.style.textShadow='0 0 ${currentPage === 'dashboard' ? '10px' : '5px'} #00ff88'"
              onclick="window.app.router.navigate('/dashboard')"
            >
              <span style="position: relative; z-index: 1;">&gt; DASHBOARD_</span>
              ${currentPage === 'dashboard' ? '<div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 2px; background: #00ff88; transform: scaleX(1); transition: transform 0.3s;"></div>' : ''}
            </button>
            <button 
              class="mono-font transition-all relative nav-link"
              style="color: ${currentPage === 'content' ? '#ffdd00' : '#99ccff'}; text-shadow: 0 0 ${currentPage === 'content' ? '10px' : '5px'} #ffdd00; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
              onmouseover="this.style.textShadow='0 0 20px #ffdd00'"
              onmouseout="this.style.textShadow='0 0 ${currentPage === 'content' ? '10px' : '5px'} #ffdd00'"
              onclick="window.app.router.navigate('/content')"
            >
              <span style="position: relative; z-index: 1;">&gt; CONTENT_</span>
              ${currentPage === 'content' ? '<div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 2px; background: #ffdd00; transform: scaleX(1); transition: transform 0.3s;"></div>' : ''}
            </button>
            <button 
              class="mono-font transition-all relative nav-link"
              style="color: ${currentPage === 'story' ? '#b300ff' : '#99ccff'}; text-shadow: 0 0 ${currentPage === 'story' ? '10px' : '5px'} #b300ff; font-size: 14px; letter-spacing: 2px; padding: 8px 16px;"
              onmouseover="this.style.textShadow='0 0 20px #b300ff'"
              onmouseout="this.style.textShadow='0 0 ${currentPage === 'story' ? '10px' : '5px'} #b300ff'"
              onclick="window.app.router.navigate('/story')"
            >
              <span style="position: relative; z-index: 1;">&gt; INFILTRATE_</span>
              ${currentPage === 'story' ? '<div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 2px; background: #b300ff; transform: scaleX(1); transition: transform 0.3s;"></div>' : ''}
            </button>
          </div>

          <!-- Mobile Menu Button -->
          <button 
            id="mobile-menu-button"
            class="md:hidden p-2 transition-all relative flex items-center justify-center"
            style="color: #00f5ff; border: 2px solid #00f5ff; border-radius: 4px; background: rgba(0, 245, 255, 0.1); box-shadow: 0 0 15px rgba(0, 245, 255, 0.3); width: 44px; height: 44px;"
            onclick="toggleMobileMenu()"
            onmouseover="this.style.boxShadow='0 0 25px rgba(0, 245, 255, 0.6)'"
            onmouseout="this.style.boxShadow='0 0 15px rgba(0, 245, 255, 0.3)'"
            aria-label="Toggle navigation menu"
          >
            <svg id="menu-icon-open" style="width: 24px; height: 24px; display: block;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
            <svg id="menu-icon-close" style="width: 24px; height: 24px; display: none; position: absolute;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <!-- Mobile Navigation Menu -->
        <div 
          id="mobile-menu"
          class="md:hidden overflow-hidden transition-all duration-300"
          style="max-height: 0; opacity: 0; background: rgba(10, 14, 39, 0.98); border-top: 1px solid rgba(0, 245, 255, 0.3); margin: 0 -1rem;"
        >
          <div class="px-4 py-4 space-y-3">
            <button 
              class="w-full text-left mono-font transition-all relative py-3 px-4 rounded"
              style="color: ${currentPage === 'home' ? '#00f5ff' : '#99ccff'}; background: ${currentPage === 'home' ? 'rgba(0, 245, 255, 0.1)' : 'transparent'}; border: 1px solid ${currentPage === 'home' ? '#00f5ff' : 'transparent'}; text-shadow: 0 0 10px ${currentPage === 'home' ? '#00f5ff' : 'transparent'}; font-size: 14px; letter-spacing: 2px;"
              onclick="window.app.router.navigate('/'); toggleMobileMenu()"
              onmouseover="this.style.background='rgba(0, 245, 255, 0.1)'; this.style.borderColor='#00f5ff'"
              onmouseout="this.style.background='${currentPage === 'home' ? 'rgba(0, 245, 255, 0.1)' : 'transparent'}'; this.style.borderColor='${currentPage === 'home' ? '#00f5ff' : 'transparent'}'"
            >
              &gt; HOME_
            </button>
            <button 
              class="w-full text-left mono-font transition-all relative py-3 px-4 rounded"
              style="color: ${currentPage === 'dashboard' ? '#00ff88' : '#99ccff'}; background: ${currentPage === 'dashboard' ? 'rgba(0, 255, 136, 0.1)' : 'transparent'}; border: 1px solid ${currentPage === 'dashboard' ? '#00ff88' : 'transparent'}; text-shadow: 0 0 10px ${currentPage === 'dashboard' ? '#00ff88' : 'transparent'}; font-size: 14px; letter-spacing: 2px;"
              onclick="window.app.router.navigate('/dashboard'); toggleMobileMenu()"
              onmouseover="this.style.background='rgba(0, 255, 136, 0.1)'; this.style.borderColor='#00ff88'"
              onmouseout="this.style.background='${currentPage === 'dashboard' ? 'rgba(0, 255, 136, 0.1)' : 'transparent'}'; this.style.borderColor='${currentPage === 'dashboard' ? '#00ff88' : 'transparent'}'"
            >
              &gt; DASHBOARD_
            </button>
            <button 
              class="w-full text-left mono-font transition-all relative py-3 px-4 rounded"
              style="color: ${currentPage === 'content' ? '#ffdd00' : '#99ccff'}; background: ${currentPage === 'content' ? 'rgba(255, 221, 0, 0.1)' : 'transparent'}; border: 1px solid ${currentPage === 'content' ? '#ffdd00' : 'transparent'}; text-shadow: 0 0 10px ${currentPage === 'content' ? '#ffdd00' : 'transparent'}; font-size: 14px; letter-spacing: 2px;"
              onclick="window.app.router.navigate('/content'); toggleMobileMenu()"
              onmouseover="this.style.background='rgba(255, 221, 0, 0.1)'; this.style.borderColor='#ffdd00'"
              onmouseout="this.style.background='${currentPage === 'content' ? 'rgba(255, 221, 0, 0.1)' : 'transparent'}'; this.style.borderColor='${currentPage === 'content' ? '#ffdd00' : 'transparent'}'"
            >
              &gt; CONTENT_
            </button>
            <button 
              class="w-full text-left mono-font transition-all relative py-3 px-4 rounded"
              style="color: ${currentPage === 'story' ? '#b300ff' : '#99ccff'}; background: ${currentPage === 'story' ? 'rgba(179, 0, 255, 0.1)' : 'transparent'}; border: 1px solid ${currentPage === 'story' ? '#b300ff' : 'transparent'}; text-shadow: 0 0 10px ${currentPage === 'story' ? '#b300ff' : 'transparent'}; font-size: 14px; letter-spacing: 2px;"
              onclick="window.app.router.navigate('/story'); toggleMobileMenu()"
              onmouseover="this.style.background='rgba(179, 0, 255, 0.1)'; this.style.borderColor='#b300ff'"
              onmouseout="this.style.background='${currentPage === 'story' ? 'rgba(179, 0, 255, 0.1)' : 'transparent'}'; this.style.borderColor='${currentPage === 'story' ? '#b300ff' : 'transparent'}'"
            >
              &gt; INFILTRATE_
            </button>
          </div>
        </div>
      </div>
    </nav>
  `
}
