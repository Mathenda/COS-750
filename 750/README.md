# 🎮 Memento Pattern Adventure

An interactive educational web application that teaches the **Memento Design Pattern** through an engaging Choose Your Own Adventure story. Built with TypeScript, Vite, and Tailwind CSS.

![Project Banner](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 📚 Overview

This project demonstrates the **Memento Design Pattern** - a behavioral pattern that allows you to save and restore an object's previous state without revealing its implementation details. Through an interactive story-based interface, students learn:

- How to implement proper encapsulation
- State capture and restoration mechanisms
- The roles of Originator, Memento, and Caretaker
- Real-world applications (undo/redo, save/load, transactions)

## ✨ Features

### 🎯 Interactive Story Mode
- **Branching narrative** with meaningful choices that affect the story
- **Inventory system** that tracks items collected throughout the adventure
- **Save/restore functionality** using multiple checkpoints
- **Visual state tracking** showing current chapter and choices made

### 📖 Educational Components
- **Pattern visualization** demonstrating Memento pattern in real-time
- **Encapsulation examples** showing how private data stays protected
- **TypeScript implementation** with strict type safety
- **Event-driven architecture** for reactive UI updates

### 🧪 Assessment Module
- **Diagnostic questions** testing understanding of encapsulation
- **Code challenges** requiring pattern implementation
- **Interactive quizzes** with immediate feedback
- **Sample solutions** with detailed explanations

## 🏗️ Architecture

### Design Pattern Implementation

```
┌─────────────────┐
│   StoryEngine   │ ◄─── Originator
│   (Originator)  │      Manages state and creates checkpoints
└────────┬────────┘
         │ creates
         ▼
┌─────────────────┐
│ StoryCheckpoint │ ◄─── Memento
│   (Memento)     │      Encapsulates state without exposing internals
└────────┬────────┘
         │ stored by
         ▼
┌─────────────────┐
│  HistoryList    │ ◄─── Caretaker
│  (Caretaker)    │      Stores checkpoints without accessing internals
└─────────────────┘
```

### Project Structure

```
750/
├── src/
│   ├── core/
│   │   ├── memento/
│   │   │   ├── storyEngine.ts      # Originator implementation
│   │   │   └── historyList.ts      # Caretaker implementation
│   │   └── router.ts                # Client-side routing
│   ├── pages/
│   │   ├── home/
│   │   │   └── home.ts              # Landing page
│   │   ├── story/
│   │   │   └── story.ts             # Interactive story interface
│   │   └── assessment/
│   │       └── assessment.ts        # Assessment module
│   ├── components/
│   │   └── shared.ts                # Reusable UI components
│   ├── style.css                    # Global styles & Tailwind imports
│   └── main.ts                      # Application entry point
├── index.html                       # HTML entry point
├── vite.config.ts                   # Vite configuration
├── tsconfig.json                    # TypeScript configuration
├── package.json                     # Dependencies & scripts
└── README.md                        # Project documentation
```

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Mathenda/COS-750.git
   cd COS-750/750
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   Or if using yarn:
   ```bash
   yarn install
   ```

### Running the Application

#### Development Mode

Start the development server with hot module replacement (HMR):

```bash
npm run dev
```

The application will be available at:
```
http://localhost:5173
```

The development server features:
- ⚡ Lightning-fast HMR
- 🔍 TypeScript type checking
- 🎨 Instant Tailwind CSS updates
- 📱 Automatic browser refresh

#### Production Build

Build the application for production:

```bash
npm run build
```

This will:
1. Run TypeScript compiler (`tsc`) to check types
2. Bundle and optimize files with Vite
3. Output to the `dist/` directory

#### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

The preview server will run at:
```
http://localhost:4173
```

## 🛠️ Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server on port 5173 |
| `npm run build` | Build for production (TypeScript + Vite) |
| `npm run preview` | Preview production build locally |

## 🎨 Technology Stack

| Technology | Purpose |
|------------|---------|
| **TypeScript** | Type-safe JavaScript with strict mode enabled |
| **Vite** | Fast build tool and development server |
| **Tailwind CSS v4** | Utility-first CSS framework |
| **@tailwindcss/vite** | Tailwind CSS integration for Vite |

## 🎓 Learning Objectives

By completing this project, you will:

1. **Understand the Memento Pattern**
   - Identify when to use the pattern
   - Implement the three key roles (Originator, Memento, Caretaker)
   - Maintain proper encapsulation principles

2. **Master TypeScript Concepts**
   - Private fields and access modifiers
   - Interfaces vs concrete implementations
   - Type safety and strict null checks
   - Event-driven programming

3. **Apply Real-World Scenarios**
   - Undo/Redo functionality
   - Save/Load state management
   - Transaction rollback patterns
   - Version control concepts

## 📖 Usage Guide

### Navigation

- **Home** - Overview of the Memento pattern and learning objectives
- **Story** - Interactive adventure demonstrating the pattern
- **Assessment** - Test your understanding with challenges and quizzes

### Story Mode Features

1. **Player Name**: Customize your character's name
2. **Make Choices**: Select from available options to progress
3. **Inventory**: Track items collected throughout the story
4. **Save Checkpoints**: Create manual saves at any point
5. **Restore**: Return to previous checkpoints to explore different paths
6. **History**: View all saved checkpoints with timestamps

### Assessment Features

1. **Diagnostic Question**: Explain encapsulation with code examples
2. **Code Challenge**: Extend the pattern to include player name in checkpoints
3. **Pattern Understanding**: Multiple choice and true/false questions

## 🔧 Configuration Files

### TypeScript (`tsconfig.json`)
- Target: ES2022
- Strict mode enabled
- No unused locals/parameters
- Module resolution: bundler

### Vite (`vite.config.ts`)
- Tailwind CSS integration via plugin
- Development server configuration
- Build optimization settings

## 🚀 Deployment

This project is ready for deployment to platforms like:

- **Vercel** (Recommended)
- **Netlify**
- **GitHub Pages**
- **Any static hosting service**

### Deploying to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Vercel will automatically detect Vite configuration
4. Deploy! ✨

## 🤝 Contributing

Contributions that enhance the educational experience are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.

## 👥 Author

**Mathenda**
- GitHub: [@Mathenda](https://github.com/Mathenda)

## 🙏 Acknowledgments

- Design pattern concepts based on "Design Patterns: Elements of Reusable Object-Oriented Software"
- Built as an educational resource for COS-750 course
- Inspired by interactive learning methodologies

## 📞 Support

If you encounter any issues or have questions:

1. Check existing [Issues](https://github.com/Mathenda/COS-750/issues)
2. Create a new issue with detailed information
3. Include screenshots and error messages when applicable

---

**Happy Learning! 🎉**

Built with ❤️ for computer science education