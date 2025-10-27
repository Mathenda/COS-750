# Memento Pattern Adventure

An interactive Choose Your Own Adventure game that teaches the Memento design pattern through hands-on experience and practical examples.

## 🎯 Project Overview

This educational application demonstrates the Memento pattern through an engaging story-driven interface where students can:

- Experience the pattern in action through interactive gameplay
- Learn about proper encapsulation and state management
- Complete coding challenges and assessments
- Understand real-world applications of the pattern

## 🏗️ Architecture

### Core Components

**Memento Pattern Implementation:**
- **Originator**: `StoryEngine` - Manages story state (chapter, inventory, choices, player name)
- **Memento**: `StoryCheckpoint` - Captures state without exposing internals
- **Caretaker**: `HistoryList` - Stores and manages checkpoints safely

**Application Structure:**
```
src/
├── core/
│   ├── memento/
│   │   ├── storyEngine.ts    # Originator implementation
│   │   └── historyList.ts    # Caretaker implementation
│   └── router.ts             # Client-side routing
├── pages/
│   ├── home/
│   │   └── home.ts           # Landing page
│   ├── story/
│   │   └── story.ts          # Interactive story interface
│   └── assessment/
│       └── assessment.ts     # Learning assessment module
├── components/
│   └── shared.ts             # Reusable UI components
└── main.ts                   # Application entry point
```

## 🚀 Technology Stack

- **Frontend**: Vanilla TypeScript, HTML5, CSS3
- **Styling**: Tailwind CSS v4
- **Build Tool**: Vite
- **Deployment**: Vercel
- **Type Safety**: TypeScript with strict mode

## 🛠️ Setup and Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd memento-pattern-adventure

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Commands
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🎮 Features

### Interactive Story Mode
- **Dynamic Narrative**: Branching storylines with meaningful choices
- **State Management**: Inventory system and choice tracking
- **Save/Restore**: Multiple checkpoint system for exploring different paths

### Educational Components
- **Pattern Visualization**: Real-time demonstration of Memento pattern principles
- **Code Examples**: TypeScript implementation showcasing best practices
- **Encapsulation Demo**: Clear examples of how private data stays protected

### Assessment Module
- **Diagnostic Questions**: Test understanding of encapsulation principles
- **Code Challenges**: Hands-on exercises extending the pattern
- **Interactive Quizzes**: Multiple choice and true/false questions

## 🎨 Design Principles

### User Experience
- **Responsive Design**: Mobile-first approach using Tailwind CSS
- **Accessibility**: Proper ARIA labels, keyboard navigation, focus management
- **Performance**: Lazy-loaded modules and optimized bundle size
- **Dark Theme**: Optimized for extended coding sessions

### Code Quality
- **Type Safety**: Comprehensive TypeScript types and interfaces
- **Encapsulation**: Proper use of private fields and controlled access
- **Separation of Concerns**: Clear distinction between UI and business logic
- **Event-Driven**: Reactive updates using custom events

## 📚 Learning Objectives

### Pattern Understanding
Students will learn to:
- Identify when to use the Memento pattern
- Implement proper encapsulation in TypeScript
- Design state capture and restore mechanisms
- Understand the roles of Originator, Memento, and Caretaker

### Practical Applications
- Undo/Redo functionality in applications
- Save/Load game states
- Transaction rollback patterns
- Version control concepts

## 🌐 Deployment

### Vercel Deployment
The application is configured for seamless Vercel deployment:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Environment Setup
No environment variables required - the application runs entirely client-side.

## 🔧 Configuration Files

- **`vite.config.ts`**: Build configuration with Tailwind CSS integration
- **`tsconfig.json`**: TypeScript configuration with strict type checking
- **`vercel.json`**: Deployment configuration for SPA routing
- **`package.json`**: Dependencies and build scripts

## 🎯 Pattern Implementation Details

### Encapsulation Demonstration
The `ConcreteStoryCheckpoint` class demonstrates proper encapsulation:
```typescript
class ConcreteStoryCheckpoint implements StoryCheckpoint {
  private readonly chapter: number;
  private readonly playerInventory: string[];
  // ... other private fields
  
  public restore(engine: StoryEngine): void {
    // Only StoryEngine can access private data
  }
}
```

### State Management
The `StoryEngine` manages all game state and creates mementos:
```typescript
public createCheckpoint(title?: string): StoryCheckpoint {
  return new ConcreteStoryCheckpoint(
    this.chapter,
    this.playerInventory,
    this.choicesMade,
    this.playerName,
    title
  );
}
```

## 🤝 Contributing

This is an educational project. Contributions that enhance the learning experience are welcome:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎓 Educational Use

This project is designed for computer science education, specifically for teaching design patterns. It can be used in:
- Software Engineering courses
- Object-Oriented Programming classes
- Design Patterns workshops
- TypeScript/JavaScript training

The interactive nature makes it suitable for both self-study and classroom instruction.