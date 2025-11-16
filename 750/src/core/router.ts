export class Router {
  private currentPage: string = '/'
  private routes: Map<string, () => void> = new Map()

  constructor() {
    this.setupRoutes()
    this.setupEventListeners()
  }

  private setupRoutes() {
    this.routes.set('/', () => this.loadHomePage())
    this.routes.set('/dashboard', () => this.loadDashboardPage())
    this.routes.set('/content', () => this.loadContentPage())
    this.routes.set('/story', () => this.loadStoryPage())
    this.routes.set('/assessment', () => this.loadAssessmentPage())
  }

  private setupEventListeners() {
    window.addEventListener('popstate', () => {
      this.navigate(window.location.pathname, false)
    })
  }

  public init() {
    this.navigate(window.location.pathname || '/', false)
  }

  public navigate(path: string, pushState: boolean = true) {
    // Extract pathname without query parameters
    const pathname = path.split('?')[0]
    const previousPathname = this.currentPage.split('?')[0]
    
    // Lifecycle hook: Call cleanup before navigation
    this.beforeNavigate(previousPathname, pathname)
    
    if (pushState) {
      window.history.pushState({}, '', path)
    }

    this.currentPage = path
    
    const route = this.routes.get(pathname)
    
    if (route) {
      route()
    } else {
      this.loadNotFoundPage()
    }
  }

  /**
   * Lifecycle hook called before navigation
   * Handles cleanup like ending study sessions when leaving content pages
   */
  private async beforeNavigate(fromPath: string, toPath: string) {
    // If navigating away from /content, end any active study session
    if (fromPath === '/content' && toPath !== '/content') {
      try {
        const { progressService } = await import('../services/ProgressService')
        if (progressService.hasActiveSession()) {
          progressService.endSession()
        }
      } catch (error) {
        console.error('Error ending session:', error)
      }
    }
    
    // If navigating away from /story, stop any TTS that's playing
    if (fromPath === '/story' && toPath !== '/story') {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }

  private async loadHomePage() {
    const { renderHomePage } = await import('../pages/home/home')
    renderHomePage()
  }

  private async loadDashboardPage() {
    const { renderDashboardPage } = await import('../pages/dashboard/dashboard')
    renderDashboardPage()
  }

  private async loadContentPage() {
    const { renderContentPage } = await import('../pages/content/content')
    renderContentPage()
  }

  private async loadStoryPage() {
    const { renderStoryPage } = await import('../pages/story/story')
    renderStoryPage()
  }

  private async loadAssessmentPage() {
    const { renderAssessmentPage } = await import('../pages/assessment/assessment')
    renderAssessmentPage()
  }

  private loadNotFoundPage() {
    const app = document.querySelector<HTMLDivElement>('#app')!
    app.innerHTML = `
      <div class="min-h-screen bg-gray-100 flex items-center justify-center">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-gray-800 mb-4">404 - Page Not Found</h1>
          <p class="text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
          <button 
            class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
            onclick="window.app.router.navigate('/')"
          >
            Go Home
          </button>
        </div>
      </div>
    `
  }

  public getCurrentPage(): string {
    return this.currentPage
  }
}