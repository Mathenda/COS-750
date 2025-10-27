export function renderHomePage(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!
  
  app.innerHTML = `
    <div class="min-h-screen bg-linear-to-br from-purple-900 via-blue-900 to-indigo-900">
      <!-- Navigation -->
      <nav class="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-bold text-white">Memento Pattern Adventure</h1>
            </div>
            <div class="flex items-center space-x-4">
              <button 
                class="text-white/80 hover:text-white transition-colors"
                onclick="window.app.router.navigate('/')"
              >
                Home
              </button>
              <button 
                class="text-white/80 hover:text-white transition-colors"
                onclick="window.app.router.navigate('/story')"
              >
                Story
              </button>
              <button 
                class="text-white/80 hover:text-white transition-colors"
                onclick="window.app.router.navigate('/assessment')"
              >
                Assessment
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Hero Section -->
      <div class="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <div class="text-center max-w-4xl mx-auto px-4">
          <div class="mb-8">
            <div class="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
              </svg>
            </div>
            <h1 class="text-5xl md:text-6xl font-bold text-white mb-6">
              Learn the 
              <span class="bg-linear-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Memento Pattern
              </span>
            </h1>
            <p class="text-xl text-white/80 mb-8 leading-relaxed">
              Master object state management through an interactive Choose Your Own Adventure story.
              Experience how the Memento pattern captures and restores state without breaking encapsulation.
            </p>
          </div>

          <!-- Pattern Overview Cards -->
          <div class="grid md:grid-cols-3 gap-6 mb-12">
            <div class="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div class="text-cyan-400 text-2xl font-bold mb-2">Originator</div>
              <div class="text-white/80 text-sm">
                <strong>StoryEngine</strong> - Manages the story state (chapter, inventory, choices)
              </div>
            </div>
            <div class="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div class="text-purple-400 text-2xl font-bold mb-2">Memento</div>
              <div class="text-white/80 text-sm">
                <strong>StoryCheckpoint</strong> - Captures state without exposing internals
              </div>
            </div>
            <div class="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div class="text-green-400 text-2xl font-bold mb-2">Caretaker</div>
              <div class="text-white/80 text-sm">
                <strong>HistoryList</strong> - Stores and manages checkpoints
              </div>
            </div>
          </div>

          <!-- Call to Action -->
          <div class="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <button 
              class="w-full sm:w-auto bg-linear-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105"
              onclick="window.app.router.navigate('/story')"
            >
              Start Adventure
            </button>
            <button 
              class="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-8 rounded-lg border border-white/20 transition-all duration-200"
              onclick="window.app.router.navigate('/assessment')"
            >
              Take Assessment
            </button>
          </div>

          <!-- Learning Objectives -->
          <div class="mt-16 bg-black/20 rounded-lg p-8 border border-white/10">
            <h2 class="text-2xl font-bold text-white mb-6">What You'll Learn</h2>
            <div class="grid md:grid-cols-2 gap-6 text-left">
              <div>
                <h3 class="text-lg font-semibold text-cyan-400 mb-2">Pattern Implementation</h3>
                <ul class="text-white/80 space-y-2">
                  <li>• How to capture object state safely</li>
                  <li>• Implementing proper encapsulation</li>
                  <li>• Managing state history efficiently</li>
                </ul>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-purple-400 mb-2">Practical Application</h3>
                <ul class="text-white/80 space-y-2">
                  <li>• Undo/Redo functionality</li>
                  <li>• Save/Load game states</li>
                  <li>• Transaction rollback patterns</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
}