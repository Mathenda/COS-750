export interface NavigationItem {
  label: string
  href: string
  isActive?: boolean
}

export function createNavigation(items: NavigationItem[]): string {
  return `
    <nav class="bg-black/50 backdrop-blur-sm border-b border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <h1 class="text-xl font-bold text-white">Memento Pattern Adventure</h1>
          </div>
          <div class="flex items-center space-x-4">
            ${items.map(item => `
              <button 
                class="text-gray-300 hover:text-white transition-colors ${item.isActive ? 'text-white border-b-2 border-blue-400' : ''}"
                onclick="window.app.router.navigate('${item.href}')"
              >
                ${item.label}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    </nav>
  `
}

export function createLoadingSpinner(): string {
  return `
    <div class="flex items-center justify-center min-h-screen">
      <div class="spinner"></div>
      <span class="ml-2 text-gray-400">Loading...</span>
    </div>
  `
}

export function createErrorMessage(message: string): string {
  return `
    <div class="min-h-screen bg-gray-900 flex items-center justify-center">
      <div class="text-center">
        <div class="text-red-400 text-6xl mb-4">⚠️</div>
        <h1 class="text-2xl font-bold text-white mb-4">Error</h1>
        <p class="text-gray-300 mb-8">${message}</p>
        <button 
          class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
          onclick="window.app.router.navigate('/')"
        >
          Go Home
        </button>
      </div>
    </div>
  `
}

// Mobile menu toggle function
export function initMobileMenu(): void {
  // Define the toggle function globally
  ;(window as any).toggleMobileMenu = function() {
    const menu = document.getElementById('mobile-menu')
    const iconOpen = document.getElementById('menu-icon-open')
    const iconClose = document.getElementById('menu-icon-close')
    const button = document.getElementById('mobile-menu-button')
    
    if (!menu || !iconOpen || !iconClose) return
    
    const isOpen = menu.style.maxHeight !== '0px' && menu.style.maxHeight !== ''
    
    if (isOpen) {
      // Close menu
      menu.style.maxHeight = '0'
      menu.style.opacity = '0'
      menu.style.marginTop = '0'
      iconOpen.style.display = 'block'
      iconClose.style.display = 'none'
      if (button) button.style.background = 'rgba(0, 245, 255, 0.1)'
    } else {
      // Open menu
      menu.style.maxHeight = '400px'
      menu.style.opacity = '1'
      menu.style.marginTop = '0.5rem'
      iconOpen.style.display = 'none'
      iconClose.style.display = 'block'
      if (button) button.style.background = 'rgba(0, 245, 255, 0.2)'
    }
  }
  
  // Close mobile menu when clicking outside (remove old listener first)
  const existingListener = (window as any)._mobileMenuClickListener
  if (existingListener) {
    document.removeEventListener('click', existingListener)
  }
  
  const clickListener = function(event: MouseEvent) {
    const menu = document.getElementById('mobile-menu')
    const button = document.getElementById('mobile-menu-button')
    const nav = document.querySelector('nav')
    
    if (!menu || !button || !nav) return
    
    const isOpen = menu.style.maxHeight !== '0px' && menu.style.maxHeight !== ''
    
    // If menu is open and click is outside nav
    if (isOpen && !nav.contains(event.target as Node)) {
      ;(window as any).toggleMobileMenu()
    }
  }
  
  // Store listener reference for cleanup
  ;(window as any)._mobileMenuClickListener = clickListener
  document.addEventListener('click', clickListener)
}