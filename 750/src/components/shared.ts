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