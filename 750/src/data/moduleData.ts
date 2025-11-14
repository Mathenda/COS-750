// Centralized module data for the application
export interface ModuleInfo {
  id: number
  title: string
  shortTitle?: string
  description: string
  color: string
  rgba: string
  icon: string
  videoPlaceholder: string
  duration: string
  difficulty: string
  objectives: number
}

export const MODULES: ModuleInfo[] = [
  {
    id: 1,
    title: 'Pattern Fundamentals',
    description: 'Learn the core concepts of the Memento pattern',
    color: '#00f5ff',
    rgba: 'rgba(0, 245, 255, 0.3)',
    icon: '📚',
    videoPlaceholder: 'https://drive.google.com/file/d/1oSFrXtxZ4p_PyBqrFdHLoSohN121_9nY/view?usp=drive_link',
    duration: '~30 min',
    difficulty: 'Beginner',
    objectives: 6
  },
  {
    id: 2,
    title: 'Code Structure & Implementation',
    shortTitle: 'Code Structure',
    description: 'Implement the pattern with proper encapsulation',
    color: '#b300ff',
    rgba: 'rgba(179, 0, 255, 0.3)',
    icon: '💻',
    videoPlaceholder: 'Implementing the Pattern',
    duration: '~45 min',
    difficulty: 'Intermediate',
    objectives: 7
  },
  {
    id: 3,
    title: 'Real-World Use Cases',
    description: 'Explore practical applications in software development',
    color: '#ffdd00',
    rgba: 'rgba(255, 221, 0, 0.3)',
    icon: '🎯',
    videoPlaceholder: 'Pattern Applications',
    duration: '~40 min',
    difficulty: 'Advanced',
    objectives: 8
  }
]

export function getModuleById(id: number): ModuleInfo | undefined {
  return MODULES.find(module => module.id === id)
}

export function getModuleTitle(id: number, useShort: boolean = false): string {
  const module = getModuleById(id)
  if (!module) return 'Unknown Module'
  return useShort && module.shortTitle ? module.shortTitle : module.title
}

export function getTotalModules(): number {
  return MODULES.length
}
