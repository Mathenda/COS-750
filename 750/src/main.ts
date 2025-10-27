import './style.css'
import { Router } from './core/router' 
import { StoryEngine } from './core/memento/storyEngine'
import { HistoryList } from './core/memento/historyList'

// Initialize the core application components
const storyEngine = new StoryEngine()
const historyList = new HistoryList()
const router = new Router()

// Set up global state
window.app = {
  storyEngine,
  historyList,
  router
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
  router.init()
})

// Type declarations for global app state
declare global {
  interface Window {
    app: {
      storyEngine: StoryEngine
      historyList: HistoryList
      router: Router
    }
  }
}
