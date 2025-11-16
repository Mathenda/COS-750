// Centralized module data for the application
export interface ModuleInfo {
  id: number
  order: number  // Display order - change this to reorder modules
  title: string
  shortTitle?: string
  description: string
  color: string
  rgba: string
  icon: string
  videoPlaceholder: string
  videoDuration: string
  duration: string
  difficulty: string
  objectives: number
  learningObjectives: string[]
  contentPreview: {
    intro: string
    details: string
  }
}

export const MODULES: ModuleInfo[] = [
  {
    id: 1,
    order: 1,  // First module
    title: 'Design Pattern Prerequisites',
    shortTitle: 'Prerequisites',
    description: 'Master foundational principles: SOLID, DRY, and design pattern theory',
    color: '#b300ff',
    rgba: 'rgba(179, 0, 255, 0.3)',
    icon: '💻',
    videoPlaceholder: 'https://drive.google.com/file/d/1Y9MxqD9sPxBhM1rkqtU2poPi9Iwd9ww5/view?usp=drive_link',
    videoDuration: '~6 min',
    duration: '~35 min',
    difficulty: 'Beginner',
    objectives: 7,
    learningObjectives: [
      'Understanding design principles and why they matter',
      'The DRY principle: "Don\'t Repeat Yourself"',
      'SOLID principles: Single Responsibility, Open/Closed, Liskov Substitution',
      'Interface Segregation and Dependency Inversion principles',
      'Introduction to the three categories of design patterns',
      'How design principles form the foundation for patterns'
    ],
    contentPreview: {
      intro: 'Learn the foundational design principles that underpin all software design patterns. This module covers SOLID, DRY, and introduces you to the three main categories of design patterns with practical C++ examples.',
      details: "You'll work with complete code examples demonstrating good and bad practices, understanding the rationale behind each principle and how they prepare you for learning the Memento pattern..."
    }
  },
  {
    id: 2,
    order: 2,  // Second module
    title: 'Pattern Fundamentals',
    description: 'Learn the core concepts of the Memento pattern',
    color: '#00f5ff',
    rgba: 'rgba(0, 245, 255, 0.3)',
    icon: '📚',
    videoPlaceholder: 'https://drive.google.com/file/d/1oSFrXtxZ4p_PyBqrFdHLoSohN121_9nY/view?usp=drive_link',
    videoDuration: '~6 min',
    duration: '~20 min',
    difficulty: 'Beginner',
    objectives: 6,
    learningObjectives: [
      'What is the Memento pattern and its purpose in software design',
      'The three key roles: <span style="color: #00ff88;">Originator</span>, <span style="color: #ff006e;">Memento</span>, and <span style="color: #b300ff;">Caretaker</span>',
      'When to use the Memento pattern in your applications',
      'Benefits and trade-offs of the pattern'
    ],
    contentPreview: {
      intro: 'The <span style="color: #00ff88; font-weight: bold;">Memento pattern</span> is a behavioral design pattern that lets you save and restore the previous state of an object without revealing the details of its implementation. This pattern is particularly useful when you need to implement undo/redo functionality, checkpoints, or transaction rollback mechanisms.',
      details: 'The pattern involves three main components working together to maintain encapsulation while providing state management capabilities...'
    }
  },
  {
    id: 3,
    order: 3,  // Third module
    title: 'Real-World Use Cases',
    description: 'Explore practical applications in software development',
    color: '#ffdd00',
    rgba: 'rgba(255, 221, 0, 0.3)',
    icon: '🎯',
    videoPlaceholder: 'https://drive.google.com/file/d/1ZpgZyg8-33Z2Hj4Gmox4t3D-0NEbyNea/view?usp=drive_link',
    videoDuration: '~6 min',
    duration: '~30 min',
    difficulty: 'Advanced',
    objectives: 8,
    learningObjectives: [
      'Text editor undo/redo functionality',
      'Game save/load systems',
      'Database transaction management',
      'Configuration and settings snapshots'
    ],
    contentPreview: {
      intro: 'Discover how the Memento pattern is used in production systems across different domains. This module features real-world case studies and practical implementation scenarios showing how the pattern solves complex state management challenges.',
      details: "Through hands-on examples, you'll see how companies use this pattern to provide reliable state management in their applications..."
    }
  },
  {
    id: 4,
    order: 4,  // Fourth module - Final Assessment
    title: 'Final Assessment',
    shortTitle: 'Assessment',
    description: 'Demonstrate mastery by building the complete Memento pattern',
    color: '#ff006e',
    rgba: 'rgba(255, 0, 110, 0.3)',
    icon: '🎓',
    videoPlaceholder: 'https://drive.google.com/file/d/1oSFrXtxZ4p_PyBqrFdHLoSohN121_9nY/view?usp=drive_link',
    videoDuration: '~6 min',
    duration: '~1 hr 30 min',
    difficulty: 'Expert',
    objectives: 1,
    learningObjectives: [
      'Construct the complete Memento pattern from scratch',
      'Arrange all three components: Memento, Originator, and Caretaker',
      'Implement proper usage patterns and state management',
      'Validate implementation through live simulation'
    ],
    contentPreview: {
      intro: 'Put your knowledge to the ultimate test! In this final assessment, you\'ll use a drag-and-drop interface to arrange code lines and build a complete, working implementation of the Memento pattern.',
      details: 'Each code line is provided—your task is to arrange them in the correct order across four sections: Memento class, Originator class, Caretaker class, and Usage example. Once arranged, use the simulation feature to validate your implementation and see it run in real-time. This hands-on assessment ensures you truly understand how all components work together.'
    }
  }
]

export function getModuleById(id: number): ModuleInfo | undefined {
  return MODULES.find(module => module.id === id)
}

export function getModulesInOrder(): ModuleInfo[] {
  return [...MODULES].sort((a, b) => a.order - b.order)
}

export function getModuleTitle(id: number, useShort: boolean = false): string {
  const module = getModuleById(id)
  if (!module) return 'Unknown Module'
  return useShort && module.shortTitle ? module.shortTitle : module.title
}

export function getTotalModules(): number {
  return MODULES.length
}
