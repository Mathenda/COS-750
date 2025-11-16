// Centralized task data for all modules

export interface TaskInfo {
  id: string
  title: string
  description: string
  content: string
}

export interface QuizQuestion {
  id: string
  type: 'mcq' | 'fill-blank' | 'code'
  question: string
  options?: string[]  // For MCQ
  placeholder?: string  // For fill-blank and code
  hint?: string  // Optional hint for code questions
  codeSnippet?: string  // Code snippet for code questions
  correctAnswer: string
}

export interface ModuleTasks {
  moduleId: number
  tasks: TaskInfo[]
  quiz: {
    taskId: string
    title: string
    description: string
    questions: QuizQuestion[]
    passMessage: string
  }
}

// Memento Pattern Tasks (Module 2)
export const MEMENTO_PATTERN_TASKS: ModuleTasks = {
  moduleId: 2,
  tasks: [
    {
      id: 'task-1-1',
      title: 'Understanding the Problem',
      description: 'Learn why we need the Memento pattern and what problems it solves.',
      content: `
        <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
          The Memento pattern addresses a common problem in software development: how to save and restore 
          the state of an object without violating encapsulation. This is crucial for features like:
        </p>
        <ul class="list-disc list-inside space-y-2 text-sm mono-font ml-4" style="color: #99ccff;">
          <li>Undo/Redo functionality in editors</li>
          <li>Save/Load game states</li>
          <li>Transaction rollback in databases</li>
          <li>Form state management in web apps</li>
        </ul>
        <div class="mt-4 p-4 rounded" style="background: rgba(0, 255, 136, 0.1); border-left: 4px solid #00ff88;">
          <p class="text-sm mono-font" style="color: #00ff88;">
            <strong>Key Insight:</strong> The pattern lets you capture and externalize an object's internal 
            state so that the object can be restored to this state later, all without breaking encapsulation.
          </p>
        </div>
      `
    },
    {
      id: 'task-1-2',
      title: 'The Three Roles',
      description: 'Understand the Originator, Memento, and Caretaker components.',
      content: `
        <div class="space-y-4">
          <div class="p-4 rounded" style="background: rgba(0, 245, 255, 0.1); border: 2px solid #00f5ff;">
            <h4 class="font-bold text-sm mb-2" style="color: #00f5ff;">1. ORIGINATOR</h4>
            <p class="text-sm mono-font mb-2" style="color: #cccccc;">
              The object whose state needs to be saved. It creates mementos containing snapshots of its current state 
              and can restore its state from a memento.
            </p>
            <pre class="text-xs mono-font p-3 rounded" style="background: rgba(0, 0, 0, 0.3); color: #99ccff;">class TextEditor {
  private text: string;
  
  createMemento(): Memento {
    return new Memento(this.text);
  }
  
  restore(memento: Memento): void {
    this.text = memento.getState();
  }
}</pre>
          </div>

          <div class="p-4 rounded" style="background: rgba(255, 0, 110, 0.1); border: 2px solid #ff006e;">
            <h4 class="font-bold text-sm mb-2" style="color: #ff006e;">2. MEMENTO</h4>
            <p class="text-sm mono-font mb-2" style="color: #cccccc;">
              Stores the internal state of the Originator. It's designed to be opaque to other objects except the Originator.
            </p>
            <pre class="text-xs mono-font p-3 rounded" style="background: rgba(0, 0, 0, 0.3); color: #99ccff;">class Memento {
  private state: string;
  
  constructor(state: string) {
    this.state = state;
  }
  
  getState(): string {
    return this.state;
  }
}</pre>
          </div>

          <div class="p-4 rounded" style="background: rgba(179, 0, 255, 0.1); border: 2px solid #b300ff;">
            <h4 class="font-bold text-sm mb-2" style="color: #b300ff;">3. CARETAKER</h4>
            <p class="text-sm mono-font mb-2" style="color: #cccccc;">
              Responsible for the memento's safekeeping. Never examines or operates on the contents of a memento.
            </p>
            <pre class="text-xs mono-font p-3 rounded" style="background: rgba(0, 0, 0, 0.3); color: #99ccff;">class History {
  private mementos: Memento[] = [];
  
  push(memento: Memento): void {
    this.mementos.push(memento);
  }
  
  pop(): Memento | undefined {
    return this.mementos.pop();
  }
}</pre>
          </div>
        </div>
      `
    },
    {
      id: 'task-1-3',
      title: 'Implementation Example',
      description: 'See a complete implementation of the Memento pattern.',
      content: `
        <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
          Here's a real-world example implementing an undo feature for a text editor:
        </p>
        <div class="p-4 rounded" style="background: rgba(10, 14, 39, 0.8); border: 2px solid #00f5ff;">
          <pre class="text-xs mono-font" style="color: #99ccff; line-height: 1.6;">// Memento: Stores editor state
class EditorMemento {
  constructor(private content: string) {}
  getContent(): string { return this.content; }
}

// Originator: The editor itself
class Editor {
  private content: string = '';
  
  type(text: string): void {
    this.content += text;
  }
  
  save(): EditorMemento {
    return new EditorMemento(this.content);
  }
  
  restore(memento: EditorMemento): void {
    this.content = memento.getContent();
  }
  
  getContent(): string {
    return this.content;
  }
}

// Caretaker: Manages history
class UndoManager {
  private history: EditorMemento[] = [];
  
  backup(memento: EditorMemento): void {
    this.history.push(memento);
  }
  
  undo(): EditorMemento | undefined {
    return this.history.pop();
  }
}

// Usage
const editor = new Editor();
const undoMgr = new UndoManager();

editor.type("Hello");
undoMgr.backup(editor.save());  // Save state

editor.type(" World");
undoMgr.backup(editor.save());  // Save state

const prev = undoMgr.undo();    // Get previous state
if (prev) editor.restore(prev); // Restore
console.log(editor.getContent()); // "Hello"</pre>
        </div>
      `
    },
    {
      id: 'task-1-4',
      title: 'Benefits & Trade-offs',
      description: 'Understand when to use the Memento pattern.',
      content: `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="p-4 rounded" style="background: rgba(0, 255, 136, 0.1); border: 2px solid #00ff88;">
            <h4 class="font-bold text-sm mb-3" style="color: #00ff88;">✓ BENEFITS</h4>
            <ul class="space-y-2 text-xs mono-font" style="color: #cccccc;">
              <li>→ Preserves encapsulation</li>
              <li>→ Simplifies the Originator</li>
              <li>→ Easy to implement undo/redo</li>
              <li>→ State management is centralized</li>
            </ul>
          </div>
          
          <div class="p-4 rounded" style="background: rgba(255, 0, 110, 0.1); border: 2px solid #ff006e;">
            <h4 class="font-bold text-sm mb-3" style="color: #ff006e;">⚠ TRADE-OFFS</h4>
            <ul class="space-y-2 text-xs mono-font" style="color: #cccccc;">
              <li>→ Can be expensive if state is large</li>
              <li>→ Memory overhead for history</li>
              <li>→ Caretaker must manage lifecycle</li>
              <li>→ Not suitable for real-time systems</li>
            </ul>
          </div>
        </div>
        
        <div class="mt-4 p-4 rounded" style="background: rgba(0, 245, 255, 0.1); border-left: 4px solid #00f5ff;">
          <p class="text-sm mono-font" style="color: #00f5ff;">
            <strong>Use When:</strong> You need to save/restore object state, implement undo functionality, 
            or create checkpoints in your application without exposing implementation details.
          </p>
        </div>
      `
    },
    {
      id: 'task-1-5',
      title: 'Common Pitfalls',
      description: 'Avoid these common mistakes when implementing Memento.',
      content: `
        <div class="space-y-4">
          <div class="p-4 rounded" style="background: rgba(255, 0, 110, 0.1); border-left: 4px solid #ff006e;">
            <h5 class="font-bold text-sm mb-2" style="color: #ff006e;">❌ Breaking Encapsulation</h5>
            <p class="text-xs mono-font mb-2" style="color: #cccccc;">
              Don't expose the Memento's internal structure. The Caretaker should treat it as a black box.
            </p>
            <pre class="text-xs mono-font p-2 rounded" style="background: rgba(0, 0, 0, 0.3); color: #ff6b9d;">// BAD: Exposing state
memento.state = "modified"; // ❌

// GOOD: Only Originator accesses state
editor.restore(memento);    // ✓</pre>
          </div>

          <div class="p-4 rounded" style="background: rgba(255, 0, 110, 0.1); border-left: 4px solid #ff006e;">
            <h5 class="font-bold text-sm mb-2" style="color: #ff006e;">❌ Unbounded History</h5>
            <p class="text-xs mono-font mb-2" style="color: #cccccc;">
              Always limit history size to prevent memory leaks.
            </p>
            <pre class="text-xs mono-font p-2 rounded" style="background: rgba(0, 0, 0, 0.3); color: #99ccff;">class History {
  private limit = 50;
  private mementos: Memento[] = [];
  
  push(m: Memento): void {
    if (this.mementos.length >= this.limit) {
      this.mementos.shift(); // Remove oldest
    }
    this.mementos.push(m);
  }
}</pre>
          </div>

          <div class="p-4 rounded" style="background: rgba(255, 0, 110, 0.1); border-left: 4px solid #ff006e;">
            <h5 class="font-bold text-sm mb-2" style="color: #ff006e;">❌ Deep vs Shallow Copy</h5>
            <p class="text-xs mono-font mb-2" style="color: #cccccc;">
              For complex objects, ensure you're making deep copies of state.
            </p>
            <pre class="text-xs mono-font p-2 rounded" style="background: rgba(0, 0, 0, 0.3); color: #99ccff;">// For objects with nested data
save(): Memento {
  return new Memento(
    JSON.parse(JSON.stringify(this.state))
  );
}</pre>
          </div>
        </div>
      `
    },
    {
      id: 'task-1-6',
      title: 'Interactive Exercise',
      description: 'Practice implementing the pattern step-by-step.',
      content: `
        <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
          Let's build a simple document editor with undo functionality. Follow these steps:
        </p>
        
        <div class="space-y-3">
          <div class="p-3 rounded" style="background: rgba(10, 14, 39, 0.8); border-left: 3px solid #00f5ff;">
            <span class="text-xs font-bold mono-font" style="color: #00f5ff;">STEP 1:</span>
            <span class="text-xs mono-font ml-2" style="color: #cccccc;">Create the Memento class to store document content</span>
          </div>
          
          <div class="p-3 rounded" style="background: rgba(10, 14, 39, 0.8); border-left: 3px solid #ff006e;">
            <span class="text-xs font-bold mono-font" style="color: #ff006e;">STEP 2:</span>
            <span class="text-xs mono-font ml-2" style="color: #cccccc;">Implement the Document class with save() and restore() methods</span>
          </div>
          
          <div class="p-3 rounded" style="background: rgba(10, 14, 39, 0.8); border-left: 3px solid #b300ff;">
            <span class="text-xs font-bold mono-font" style="color: #b300ff;">STEP 3:</span>
            <span class="text-xs mono-font ml-2" style="color: #cccccc;">Create the History class to manage saved states</span>
          </div>
          
          <div class="p-3 rounded" style="background: rgba(10, 14, 39, 0.8); border-left: 3px solid #00ff88;">
            <span class="text-xs font-bold mono-font" style="color: #00ff88;">STEP 4:</span>
            <span class="text-xs mono-font ml-2" style="color: #cccccc;">Test the undo functionality</span>
          </div>
        </div>

        <div class="mt-4 p-4 rounded" style="background: rgba(179, 0, 255, 0.1); border: 2px solid #b300ff;">
          <p class="text-xs mono-font" style="color: #b300ff;">
            <strong>Challenge:</strong> Try implementing a redo feature as well! You'll need to maintain two stacks: 
            one for undo and one for redo operations.
          </p>
        </div>
      `
    }
  ],
  quiz: {
    taskId: 'task-1-7',
    title: 'Knowledge Check',
    description: 'Test your understanding of the Memento pattern.',
    passMessage: 'Perfect score! You have mastered the Memento pattern fundamentals.',
    questions: [
      {
        id: 'q1-1',
        type: 'mcq',
        question: 'What is the primary purpose of the Memento pattern?',
        options: [
          'To create multiple instances of an object',
          'To notify observers about state changes',
          'To capture and restore an object\'s state without violating encapsulation',
          'To define a family of algorithms'
        ],
        correctAnswer: 'c'
      },
      {
        id: 'q1-2',
        type: 'mcq',
        question: 'Which component is responsible for storing the memento but never examining its contents?',
        options: [
          'Originator',
          'Caretaker',
          'Memento',
          'Observer'
        ],
        correctAnswer: 'b'
      },
      {
        id: 'q1-3',
        type: 'mcq',
        question: 'When should you use the Memento pattern?',
        options: [
          'When implementing undo/redo functionality',
          'When creating a single instance of a class',
          'When defining one-to-many dependencies',
          'When composing objects into tree structures'
        ],
        correctAnswer: 'a'
      },
      {
        id: 'fill1-1',
        type: 'fill-blank',
        question: 'The _____ object stores the internal state of the Originator and is designed to be opaque to other objects.',
        placeholder: '___________',
        correctAnswer: 'memento'
      },
      {
        id: 'fill1-2',
        type: 'fill-blank',
        question: 'The _____ is responsible for the memento\'s safekeeping but never examines its contents.',
        placeholder: '___________',
        correctAnswer: 'caretaker'
      },
      {
        id: 'code1-1',
        type: 'code',
        question: 'Complete the Originator class method:',
        codeSnippet: `class TextEditor {
  private content: string = '';
  
  _________(): EditorMemento {
    return new EditorMemento(this.content);
  }
}`,
        placeholder: 'method name',
        hint: 'Hint: This method should return a new Memento containing the current state',
        correctAnswer: 'creatememento'
      },
      {
        id: 'code1-2',
        type: 'code',
        question: 'Complete the Caretaker method name:',
        codeSnippet: `class History {
  private mementos: Memento[] = [];
  
  _________(memento: Memento): void {
    this.mementos.push(memento);
  }
}`,
        placeholder: 'method name',
        hint: 'Hint: This method adds a memento to the history',
        correctAnswer: 'save'
      }
    ]
  }
}

// Prerequisites Tasks (Module 1)
export const PREREQUISITES_TASKS: ModuleTasks = {
  moduleId: 1,
  tasks: [
    {
      id: 'task-2-1',
      title: 'Introduction to Design Principles',
      description: 'Understand what makes code maintainable and why principles matter.',
      content: `
        <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
          Software design principles are guidelines that help create maintainable, scalable, and flexible code.
          They evolved from decades of experience solving common problems in software development.
        </p>
        <div class="space-y-3 text-sm mono-font" style="color: #99ccff;">
          <div class="flex items-start gap-3">
            <span style="color: #b300ff;">→</span>
            <span><strong>Maintainability:</strong> Easy to understand and modify</span>
          </div>
          <div class="flex items-start gap-3">
            <span style="color: #b300ff;">→</span>
            <span><strong>Scalability:</strong> Can grow without complete rewrites</span>
          </div>
          <div class="flex items-start gap-3">
            <span style="color: #b300ff;">→</span>
            <span><strong>Flexibility:</strong> Adapts to changing requirements</span>
          </div>
          <div class="flex items-start gap-3">
            <span style="color: #b300ff;">→</span>
            <span><strong>Reusability:</strong> Components work in multiple contexts</span>
          </div>
        </div>
        <div class="mt-4 p-4 rounded" style="background: rgba(179, 0, 255, 0.1); border-left: 4px solid #b300ff;">
          <p class="text-sm mono-font" style="color: #b300ff;">
            <strong>Key Insight:</strong> Design principles are the foundation upon which design patterns are built.
          </p>
        </div>
      `
    },
    {
      id: 'task-2-2',
      title: 'DRY Principle',
      description: 'Master "Don\'t Repeat Yourself" for code reusability.',
      content: `
        <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
          DRY states: "Every piece of knowledge must have a single, unambiguous, authoritative representation."
          It's about eliminating duplicated logic and intent, not just copy-pasted code.
        </p>
        <div class="p-4 rounded mb-4" style="background: rgba(10, 14, 39, 0.8); border: 2px solid #b300ff;">
          <h5 class="text-sm font-bold mb-2" style="color: #b300ff;">Before DRY:</h5>
          <pre class="text-xs mono-font" style="color: #99ccff;">void saveUser(User u) {
  if (u.email.find("@") != string::npos && u.age >= 18)
    db.save(u);
}

void updateUser(User u) {
  if (u.email.find("@") != string::npos && u.age >= 18)
    db.update(u);
}</pre>
        </div>
        <div class="p-4 rounded" style="background: rgba(0, 255, 136, 0.1); border: 2px solid #00ff88;">
          <h5 class="text-sm font-bold mb-2" style="color: #00ff88;">After DRY:</h5>
          <pre class="text-xs mono-font" style="color: #99ccff;">bool isValid(User u) {
  return u.email.find("@") != string::npos && u.age >= 18;
}

void saveUser(User u) {
  if (isValid(u)) db.save(u);
}

void updateUser(User u) {
  if (isValid(u)) db.update(u);
}</pre>
        </div>
      `
    },
    {
      id: 'task-2-3',
      title: 'SOLID: Single Responsibility',
      description: 'Learn SRP - a class should have one reason to change.',
      content: `
        <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
          <strong style="color: #b300ff;">Single Responsibility Principle (SRP):</strong>
          A class should have one, and only one, reason to change.
        </p>
        <div class="p-4 rounded mb-4" style="background: rgba(255, 0, 110, 0.1); border: 2px solid #ff006e;">
          <h5 class="text-sm font-bold mb-2" style="color: #ff006e;">❌ Violation:</h5>
          <pre class="text-xs mono-font" style="color: #cccccc;">class User {
public:
  std::string name, email;
  
  void saveToDatabase() { }
  void sendEmail() { }
  void generateReport() { }
  void validate() { }
};
// 4 reasons to change!</pre>
        </div>
        <div class="p-4 rounded" style="background: rgba(0, 255, 136, 0.1); border: 2px solid #00ff88;">
          <h5 class="text-sm font-bold mb-2" style="color: #00ff88;">✓ Solution:</h5>
          <pre class="text-xs mono-font" style="color: #cccccc;">class User { 
public:
  std::string name, email; 
};

class UserRepository { 
public:
  void save(User u); 
};

class EmailService { 
public:
  void send(User u); 
};

class ReportGenerator { 
public:
  void generate(User u); 
};

class UserValidator { 
public:
  bool isValid(User u); 
};</pre>
        </div>
      `
    },
    {
      id: 'task-2-4',
      title: 'SOLID: Open/Closed & Liskov',
      description: 'Open for extension, closed for modification + substitution principle.',
      content: `
        <div class="space-y-4">
          <div class="p-4 rounded" style="background: rgba(0, 245, 255, 0.1); border: 2px solid #00f5ff;">
            <h4 class="font-bold text-sm mb-2" style="color: #00f5ff;">Open/Closed Principle (OCP)</h4>
            <p class="text-xs mono-font mb-2" style="color: #cccccc;">
              Software entities should be open for extension but closed for modification.
            </p>
            <pre class="text-xs mono-font p-2 rounded" style="background: rgba(0, 0, 0, 0.3); color: #99ccff;">// Use abstraction to extend behavior
class Shape {
public:
  virtual double area() = 0;
  virtual ~Shape() = default;
};

class Circle : public Shape {
public:
  double area() override { return M_PI * r * r; }
};

class Rectangle : public Shape {
public:
  double area() override { return w * h; }
};

// Add new shapes without modifying existing code</pre>
          </div>

          <div class="p-4 rounded" style="background: rgba(255, 0, 110, 0.1); border: 2px solid #ff006e;">
            <h4 class="font-bold text-sm mb-2" style="color: #ff006e;">Liskov Substitution Principle (LSP)</h4>
            <p class="text-xs mono-font mb-2" style="color: #cccccc;">
              Objects of a superclass should be replaceable with objects of a subclass without breaking the application.
            </p>
            <pre class="text-xs mono-font p-2 rounded" style="background: rgba(0, 0, 0, 0.3); color: #99ccff;">class Bird { 
public:
  virtual void fly() { } 
};

// BAD: Penguin can't fly, breaks LSP
class Penguin : public Bird { 
public:
  void fly() override { throw std::runtime_error("Can't fly"); } 
};

// GOOD: More specific hierarchy
class Flyable {
public:
  virtual void fly() = 0;
  virtual ~Flyable() = default;
};

class Sparrow : public Flyable {
public:
  void fly() override { /* implementation */ }
};</pre>
          </div>
        </div>
      `
    },
    {
      id: 'task-2-5',
      title: 'SOLID: Interface Segregation & Dependency Inversion',
      description: 'Client-specific interfaces and depend on abstractions.',
      content: `
        <div class="space-y-4">
          <div class="p-4 rounded" style="background: rgba(179, 0, 255, 0.1); border: 2px solid #b300ff;">
            <h4 class="font-bold text-sm mb-2" style="color: #b300ff;">Interface Segregation Principle (ISP)</h4>
            <p class="text-xs mono-font mb-2" style="color: #cccccc;">
              No client should be forced to depend on methods it does not use.
            </p>
            <pre class="text-xs mono-font p-2 rounded" style="background: rgba(0, 0, 0, 0.3); color: #99ccff;">// BAD: Fat interface
class Worker {
public:
  virtual void work() = 0;
  virtual void eat() = 0;
  virtual void sleep() = 0;
};

// GOOD: Segregated interfaces
class Workable {
public:
  virtual void work() = 0;
  virtual ~Workable() = default;
};

class Eatable {
public:
  virtual void eat() = 0;
  virtual ~Eatable() = default;
};

class Sleepable {
public:
  virtual void sleep() = 0;
  virtual ~Sleepable() = default;
};</pre>
          </div>

          <div class="p-4 rounded" style="background: rgba(0, 255, 136, 0.1); border: 2px solid #00ff88;">
            <h4 class="font-bold text-sm mb-2" style="color: #00ff88;">Dependency Inversion Principle (DIP)</h4>
            <p class="text-xs mono-font mb-2" style="color: #cccccc;">
              High-level modules should not depend on low-level modules. Both should depend on abstractions.
            </p>
            <pre class="text-xs mono-font p-2 rounded" style="background: rgba(0, 0, 0, 0.3); color: #99ccff;">// BAD: Direct dependency
class App {
private:
  MySQL* db = new MySQL();
};

// GOOD: Depend on abstraction
class Database {
public:
  virtual void query() = 0;
  virtual ~Database() = default;
};

class App {
private:
  Database* db;
public:
  App(Database* database) : db(database) {}
};</pre>
          </div>
        </div>
      `
    },
    {
      id: 'task-2-6',
      title: 'Introduction to Design Patterns',
      description: 'Learn the three main categories of design patterns.',
      content: `
        <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
          Design patterns are reusable solutions to common problems in software design.
          They're categorized into three main types:
        </p>
        
        <div class="space-y-4">
          <div class="p-4 rounded" style="background: rgba(0, 245, 255, 0.1); border-left: 4px solid #00f5ff;">
            <h4 class="font-bold text-sm mb-2" style="color: #00f5ff;">1. CREATIONAL PATTERNS</h4>
            <p class="text-xs mono-font mb-2" style="color: #cccccc;">
              Deal with object creation mechanisms
            </p>
            <div class="text-xs mono-font" style="color: #99ccff;">
              • Singleton, Factory, Builder, Prototype, Abstract Factory
            </div>
          </div>

          <div class="p-4 rounded" style="background: rgba(255, 0, 110, 0.1); border-left: 4px solid #ff006e;">
            <h4 class="font-bold text-sm mb-2" style="color: #ff006e;">2. STRUCTURAL PATTERNS</h4>
            <p class="text-xs mono-font mb-2" style="color: #cccccc;">
              Deal with object composition and relationships
            </p>
            <div class="text-xs mono-font" style="color: #99ccff;">
              • Adapter, Bridge, Composite, Decorator, Facade, Proxy
            </div>
          </div>

          <div class="p-4 rounded" style="background: rgba(179, 0, 255, 0.1); border-left: 4px solid #b300ff;">
            <h4 class="font-bold text-sm mb-2" style="color: #b300ff;">3. BEHAVIORAL PATTERNS</h4>
            <p class="text-xs mono-font mb-2" style="color: #cccccc;">
              Deal with object collaboration and responsibility
            </p>
            <div class="text-xs mono-font" style="color: #99ccff;">
              • Observer, Strategy, Command, <strong>Memento</strong>, State, Template Method
            </div>
          </div>
        </div>

        <div class="mt-4 p-4 rounded" style="background: rgba(0, 255, 136, 0.1); border: 2px solid #00ff88;">
          <p class="text-xs mono-font" style="color: #00ff88;">
            <strong>Note:</strong> The Memento pattern you're learning is a Behavioral pattern that focuses on 
            capturing and restoring object state.
          </p>
        </div>
      `
    }
  ],
  quiz: {
    taskId: 'task-2-7',
    title: 'Prerequisites Quiz',
    description: 'Test your knowledge of design principles.',
    passMessage: 'Excellent! You understand the foundational principles. Proceed to the next module!',
    questions: [
      {
        id: 'q2-1',
        type: 'mcq',
        question: 'Which SOLID principle states "a class should have one reason to change"?',
        options: [
          'Open/Closed Principle',
          'Single Responsibility Principle',
          'Dependency Inversion Principle',
          'Interface Segregation Principle'
        ],
        correctAnswer: 'b'
      },
      {
        id: 'q2-2',
        type: 'mcq',
        question: 'The Memento pattern belongs to which category?',
        options: [
          'Creational',
          'Structural',
          'Behavioral',
          'Architectural'
        ],
        correctAnswer: 'c'
      },
      {
        id: 'fill2-1',
        type: 'fill-blank',
        question: 'DRY stands for "Don\'t _____ Yourself"',
        placeholder: 'Type your answer...',
        correctAnswer: 'repeat'
      }
    ]
  }
}

// Real-World Use Cases Tasks (Module 3)
export const REAL_WORLD_TASKS: ModuleTasks = {
  moduleId: 3,
  tasks: [
    {
      id: 'task-3-1',
      title: 'Text Editor Undo/Redo',
      description: 'Explore how the Memento pattern powers text editor functionality.',
      content: `
        <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
          One of the most common applications of the Memento pattern is in text editors, where users 
          expect robust undo/redo functionality. Every text editor you use—from VS Code to Google Docs—
          relies on state management patterns similar to Memento.
        </p>
        
        <div class="p-4 rounded mb-4" style="background: rgba(255, 221, 0, 0.1); border-left: 4px solid #ffdd00;">
          <h4 class="text-sm font-bold mb-2" style="color: #ffdd00;">💡 KEY INSIGHT:</h4>
          <p class="text-xs mono-font" style="color: #cccccc; line-height: 1.6;">
            Text editors create snapshots of document state at each significant change. The Memento pattern 
            ensures that the internal document structure remains encapsulated—the history manager doesn't 
            need to know about formatting, styling, or complex data structures.
          </p>
        </div>

        <div class="p-4 rounded mb-4" style="background: rgba(0, 0, 0, 0.3);">
          <h4 class="text-sm font-bold mb-3" style="color: #ffdd00;">IMPLEMENTATION EXAMPLE:</h4>
          <pre class="text-xs mono-font" style="color: #99ccff; line-height: 1.6;">
class DocumentMemento {
    private content: string
    private cursorPosition: number
    private timestamp: number

    constructor(content: string, cursor: number) {
        this.content = content
        this.cursorPosition = cursor
        this.timestamp = Date.now()
    }
}

class TextEditor {
    private content: string = ""
    private cursor: number = 0

    write(text: string): void {
        this.content += text
        this.cursor = this.content.length
    }

    save(): DocumentMemento {
        return new DocumentMemento(this.content, this.cursor)
    }

    restore(memento: DocumentMemento): void {
        this.content = memento.getContent()
        this.cursor = memento.getCursor()
    }
}</pre>
        </div>

        <div class="p-4 rounded" style="background: rgba(0, 255, 136, 0.1); border-left: 4px solid #00ff88;">
          <h4 class="text-sm font-bold mb-2" style="color: #00ff88;">✅ BENEFITS:</h4>
          <ul class="text-xs mono-font space-y-1" style="color: #cccccc;">
            <li>• Users can undo/redo unlimited operations</li>
            <li>• Document state is preserved with complete fidelity</li>
            <li>• No coupling between history manager and document structure</li>
            <li>• Memory efficient when using incremental snapshots</li>
          </ul>
        </div>
      `
    },
    {
      id: 'task-3-2',
      title: 'Game Save/Load Systems',
      description: 'Learn how games implement save states using Memento.',
      content: `
        <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
          Modern games allow players to save their progress and return later. The Memento pattern is 
          perfect for this because it captures the entire game state—player position, inventory, quest 
          progress, etc.—without exposing internal implementation details.
        </p>

        <div class="p-4 rounded mb-4" style="background: rgba(255, 221, 0, 0.1); border-left: 4px solid #ffdd00;">
          <h4 class="text-sm font-bold mb-2" style="color: #ffdd00;">🎮 GAME EXAMPLE:</h4>
          <p class="text-xs mono-font mb-2" style="color: #cccccc;">
            Consider an RPG where the player's state includes:
          </p>
          <ul class="text-xs mono-font space-y-1" style="color: #99ccff;">
            <li>• Health, mana, and experience points</li>
            <li>• Inventory items and equipment</li>
            <li>• Quest completion status</li>
            <li>• World state (doors opened, enemies defeated)</li>
          </ul>
        </div>

        <div class="p-4 rounded mb-4" style="background: rgba(0, 0, 0, 0.3);">
          <h4 class="text-sm font-bold mb-3" style="color: #ffdd00;">SAVE SYSTEM CODE:</h4>
          <pre class="text-xs mono-font" style="color: #99ccff; line-height: 1.6;">
class GameMemento {
    private playerState: PlayerData
    private worldState: WorldData
    private saveTime: number

    constructor(player: PlayerData, world: WorldData) {
        this.playerState = this.deepCopy(player)
        this.worldState = this.deepCopy(world)
        this.saveTime = Date.now()
    }

    getSaveName(): string {
        return \`Save \${new Date(this.saveTime).toLocaleString()}\`
    }
}

class GameEngine {
    private player: PlayerData
    private world: WorldData

    createSave(): GameMemento {
        return new GameMemento(this.player, this.world)
    }

    loadSave(save: GameMemento): void {
        this.player = save.getPlayerData()
        this.world = save.getWorldData()
    }
}</pre>
        </div>

        <div class="p-4 rounded" style="background: rgba(0, 245, 255, 0.1); border-left: 4px solid #00f5ff;">
          <h4 class="text-sm font-bold mb-2" style="color: #00f5ff;">⚡ ADVANCED FEATURES:</h4>
          <ul class="text-xs mono-font space-y-1" style="color: #cccccc;">
            <li>• Autosave at checkpoints creates automatic mementos</li>
            <li>• Multiple save slots = multiple caretakers</li>
            <li>• Cloud saves serialize mementos to JSON</li>
            <li>• Quicksave/quickload for rapid state swapping</li>
          </ul>
        </div>
      `
    },
    {
      id: 'task-3-3',
      title: 'Database Transactions',
      description: 'Discover how databases use Memento-like patterns for rollback.',
      content: `
        <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
          Database transaction systems use concepts similar to the Memento pattern to implement 
          COMMIT and ROLLBACK operations. When a transaction starts, the database captures the 
          current state, allowing it to restore if the transaction fails.
        </p>

        <div class="p-4 rounded mb-4" style="background: rgba(255, 221, 0, 0.1); border-left: 4px solid #ffdd00;">
          <h4 class="text-sm font-bold mb-2" style="color: #ffdd00;">🔄 TRANSACTION FLOW:</h4>
          <ol class="text-xs mono-font space-y-1" style="color: #cccccc;">
            <li>1. BEGIN TRANSACTION → Create memento of current state</li>
            <li>2. Execute operations → Modify state</li>
            <li>3. COMMIT → Discard memento, changes permanent</li>
            <li>4. ROLLBACK → Restore from memento, discard changes</li>
          </ol>
        </div>

        <div class="p-4 rounded mb-4" style="background: rgba(0, 0, 0, 0.3);">
          <h4 class="text-sm font-bold mb-3" style="color: #ffdd00;">SIMPLIFIED IMPLEMENTATION:</h4>
          <pre class="text-xs mono-font" style="color: #99ccff; line-height: 1.6;">
class TransactionMemento {
    private snapshot: Map<string, any>

    constructor(data: Map<string, any>) {
        this.snapshot = new Map(data) // Deep copy
    }

    getSnapshot(): Map<string, any> {
        return new Map(this.snapshot)
    }
}

class Database {
    private data: Map<string, any> = new Map()
    private transaction?: TransactionMemento

    beginTransaction(): void {
        this.transaction = new TransactionMemento(this.data)
    }

    commit(): void {
        this.transaction = undefined // Discard savepoint
    }

    rollback(): void {
        if (this.transaction) {
            this.data = this.transaction.getSnapshot()
            this.transaction = undefined
        }
    }

    write(key: string, value: any): void {
        this.data.set(key, value)
    }
}</pre>
        </div>

        <div class="p-4 rounded" style="background: rgba(179, 0, 255, 0.1); border-left: 4px solid #b300ff;">
          <h4 class="text-sm font-bold mb-2" style="color: #b300ff;">🎯 REAL-WORLD DATABASES:</h4>
          <ul class="text-xs mono-font space-y-1" style="color: #cccccc;">
            <li>• PostgreSQL: Uses Write-Ahead Logging (WAL) with snapshots</li>
            <li>• MySQL: InnoDB storage engine maintains undo logs</li>
            <li>• MongoDB: Multi-document transactions with abort capability</li>
            <li>• Redis: MULTI/EXEC commands create atomic snapshots</li>
          </ul>
        </div>
      `
    },
    {
      id: 'task-3-4',
      title: 'Configuration Management',
      description: 'See how applications manage settings snapshots.',
      content: `
        <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
          Applications with complex configuration systems often use the Memento pattern to allow 
          users to preview changes, revert to defaults, or save/load configuration profiles.
        </p>

        <div class="p-4 rounded mb-4" style="background: rgba(255, 221, 0, 0.1); border-left: 4px solid #ffdd00;">
          <h4 class="text-sm font-bold mb-2" style="color: #ffdd00;">⚙️ USE CASES:</h4>
          <ul class="text-xs mono-font space-y-1" style="color: #cccccc;">
            <li>• IDE settings: Save/restore editor configurations</li>
            <li>• Graphics software: Store presets for filters and effects</li>
            <li>• System preferences: Import/export settings bundles</li>
            <li>• Form builders: Save draft states before submission</li>
          </ul>
        </div>

        <div class="p-4 rounded mb-4" style="background: rgba(0, 0, 0, 0.3);">
          <h4 class="text-sm font-bold mb-3" style="color: #ffdd00;">CONFIGURATION EXAMPLE:</h4>
          <pre class="text-xs mono-font" style="color: #99ccff; line-height: 1.6;">
class ConfigMemento {
    private settings: Record<string, any>
    private profileName: string

    constructor(settings: Record<string, any>, name: string) {
        this.settings = JSON.parse(JSON.stringify(settings))
        this.profileName = name
    }

    getName(): string { return this.profileName }
    getSettings(): Record<string, any> { 
        return JSON.parse(JSON.stringify(this.settings)) 
    }
}

class AppSettings {
    private config: Record<string, any> = {}

    updateSetting(key: string, value: any): void {
        this.config[key] = value
    }

    saveProfile(name: string): ConfigMemento {
        return new ConfigMemento(this.config, name)
    }

    loadProfile(memento: ConfigMemento): void {
        this.config = memento.getSettings()
    }

    resetToDefaults(): void {
        this.config = this.getDefaultConfig()
    }
}</pre>
        </div>

        <div class="p-4 rounded" style="background: rgba(0, 255, 136, 0.1); border-left: 4px solid #00ff88;">
          <h4 class="text-sm font-bold mb-2" style="color: #00ff88;">💾 PERSISTENCE:</h4>
          <p class="text-xs mono-font" style="color: #cccccc; line-height: 1.6;">
            Mementos can be serialized to JSON and saved to files or cloud storage, enabling 
            cross-device synchronization and backup/restore functionality.
          </p>
        </div>
      `
    }
  ],
  quiz: {
    taskId: 'task-3-quiz',
    title: 'Real-World Applications Quiz',
    description: 'Test your understanding of how the Memento pattern is used in production systems.',
    questions: [
      {
        id: 'q3-1',
        type: 'mcq',
        question: 'Why is the Memento pattern ideal for text editor undo/redo functionality?',
        options: [
          'It makes the editor run faster',
          'It preserves encapsulation while capturing state',
          'It reduces memory usage',
          'It simplifies the user interface'
        ],
        correctAnswer: 'b'
      },
      {
        id: 'q3-2',
        type: 'mcq',
        question: 'In a game save system, what does the Memento typically store?',
        options: [
          'Only the player\'s current position',
          'Just the current level number',
          'Complete game state including player and world data',
          'Only the graphics settings'
        ],
        correctAnswer: 'c'
      },
      {
        id: 'q3-3',
        type: 'mcq',
        question: 'How do database transactions use Memento-like patterns?',
        options: [
          'To speed up queries',
          'To capture state for rollback on failure',
          'To compress data',
          'To encrypt sensitive information'
        ],
        correctAnswer: 'b'
      },
      {
        id: 'q3-4',
        type: 'fill-blank',
        question: 'In configuration management, mementos can be __________ to JSON for persistence.',
        placeholder: 'serialized',
        correctAnswer: 'serialized'
      },
      {
        id: 'q3-5',
        type: 'mcq',
        question: 'What is a key advantage of using Memento for application settings?',
        options: [
          'Settings load faster',
          'Users can save/restore configuration profiles',
          'Less storage space required',
          'Automatic bug fixes'
        ],
        correctAnswer: 'b'
      }
    ],
    passMessage: 'Excellent! You understand how the Memento pattern is applied in real-world systems.'
  }
}

// Final Assessment Tasks (Module 4)
export const FINAL_ASSESSMENT_TASKS: ModuleTasks = {
  moduleId: 4,
  tasks: [
    {
      id: 'task-4-1',
      title: 'Assessment Overview',
      description: 'Understand the final assessment challenge.',
      content: `
        <div class="p-6 rounded" style="background: rgba(255, 0, 110, 0.1); border: 2px solid #ff006e;">
          <h3 class="text-xl font-bold cyber-font mb-4" style="color: #ff006e; letter-spacing: 2px;">
            FINAL_CHALLENGE
          </h3>
          
          <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
            Welcome to the final assessment! This is your opportunity to demonstrate complete mastery of the 
            Memento pattern by constructing a working implementation from provided code lines.
          </p>

          <div class="space-y-4 mb-6">
            <div class="p-4 rounded" style="background: rgba(0, 0, 0, 0.3); border-left: 4px solid #00f5ff;">
              <h4 class="text-sm font-bold mb-2" style="color: #00f5ff;">📋 WHAT YOU'LL DO:</h4>
              <ul class="text-xs mono-font space-y-2" style="color: #cccccc;">
                <li>• Organize code lines within four pre-populated sections</li>
                <li>• Section 1: Memento class (stores state)</li>
                <li>• Section 2: Originator class (creates/restores state)</li>
                <li>• Section 3: Caretaker class (manages history)</li>
              </ul>
            </div>

            <div class="p-4 rounded" style="background: rgba(0, 0, 0, 0.3); border-left: 4px solid #b300ff;">
              <h4 class="text-sm font-bold mb-2" style="color: #b300ff;">🎮 HOW IT WORKS:</h4>
              <ul class="text-xs mono-font space-y-2" style="color: #cccccc;">
                <li>• Each section already contains all its code lines—they're just shuffled</li>
                <li>• Drag lines within each section to arrange them in the correct order</li>
                <li>• You can move lines between sections if needed</li>
                <li>• Click "SIMULATE" to validate and run your implementation</li>
              </ul>
            </div>

            <div class="p-4 rounded" style="background: rgba(0, 0, 0, 0.3); border-left: 4px solid #00ff88;">
              <h4 class="text-sm font-bold mb-2" style="color: #00ff88;">✅ SUCCESS CRITERIA:</h4>
              <ul class="text-xs mono-font space-y-2" style="color: #cccccc;">
                <li>• All three sections must be correctly arranged</li>
                <li>• The simulation must run without errors</li>
                <li>• The output must match the expected behavior</li>
              </ul>
            </div>
          </div>

          <div class="p-4 rounded text-center" style="background: rgba(255, 0, 110, 0.2);">
            <p class="text-sm font-bold mono-font" style="color: #ff006e;">
              💡 TIP: Review the pattern structure before starting. Remember: Memento stores state, 
              Originator creates/restores it, and Caretaker manages the history.
            </p>
          </div>
        </div>
      `
    },
    {
      id: 'task-4-2',
      title: 'Pattern Review',
      description: 'Quick refresher on the Memento pattern structure.',
      content: `
        <div class="space-y-4">
          <p class="text-sm mono-font mb-4" style="color: #cccccc; line-height: 1.8;">
            Before you begin, let's review the key components and their responsibilities:
          </p>

          <div class="p-4 rounded" style="background: rgba(255, 0, 110, 0.1); border: 2px solid #ff006e;">
            <h4 class="font-bold text-sm mb-3" style="color: #ff006e;">
              1. MEMENTO CLASS (TextMemento)
            </h4>
            <div class="text-xs mono-font space-y-1" style="color: #cccccc;">
              <p>→ Stores the content and timestamp</p>
              <p>→ Has a constructor that accepts content</p>
              <p>→ Provides getContent() and getTimestamp() methods</p>
              <p>→ Should NOT allow direct modification of stored data</p>
            </div>
          </div>

          <div class="p-4 rounded" style="background: rgba(0, 245, 255, 0.1); border: 2px solid #00f5ff;">
            <h4 class="font-bold text-sm mb-3" style="color: #00f5ff;">
              2. ORIGINATOR CLASS (TextEditor)
            </h4>
            <div class="text-xs mono-font space-y-1" style="color: #cccccc;">
              <p>→ Has internal state (content)</p>
              <p>→ Has a write() method to modify content</p>
              <p>→ Has a save() method that returns a new Memento</p>
              <p>→ Has a restore() method that takes a Memento</p>
              <p>→ Has a getContent() method to retrieve current content</p>
            </div>
          </div>

          <div class="p-4 rounded" style="background: rgba(179, 0, 255, 0.1); border: 2px solid #b300ff;">
            <h4 class="font-bold text-sm mb-3" style="color: #b300ff;">
              3. CARETAKER CLASS (History)
            </h4>
            <div class="text-xs mono-font space-y-1" style="color: #cccccc;">
              <p>→ Manages an array of Mementos</p>
              <p>→ Has a backup() method to save a Memento</p>
              <p>→ Has an undo() method that pops and returns a Memento</p>
              <p>→ Has a getHistory() method for read-only access</p>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'task-4-final',
      title: 'Complete the Assessment',
      description: 'Arrange all code lines and simulate your implementation.',
      content: `
        <div class="p-6 rounded text-center" style="background: rgba(255, 0, 110, 0.1); border: 2px solid #ff006e;">
          <h3 class="text-2xl font-bold cyber-font mb-4" style="color: #ff006e; letter-spacing: 3px;">
            🎯 BEGIN_ASSESSMENT
          </h3>
          
          <p class="text-sm mono-font mb-6" style="color: #cccccc;">
            Navigate to the assessment page to complete the drag-and-drop challenge.
          </p>

          <button 
            onclick="window.app.router.navigate('/assessment')"
            class="px-8 py-3 rounded cyber-font font-bold text-lg"
            style="background: linear-gradient(135deg, #ff006e, #b300ff); color: #ffffff; box-shadow: 0 0 20px rgba(255, 0, 110, 0.5); border: 2px solid #ff006e;"
          >
            START_ASSESSMENT &gt;&gt;
          </button>

          <div class="mt-6 p-4 rounded" style="background: rgba(0, 0, 0, 0.3);">
            <p class="text-xs mono-font" style="color: #999;">
              <strong>Note:</strong> You can return to this module at any time to review the pattern structure 
              before completing the assessment.
            </p>
          </div>
        </div>
      `
    }
  ],
  quiz: {
    taskId: 'task-4-quiz',
    title: 'Post-Assessment Reflection',
    description: 'Reflect on your learning experience.',
    passMessage: 'Thank you for completing the course! You have demonstrated mastery of the Memento pattern.',
    questions: [
      {
        id: 'q4-1',
        type: 'mcq',
        question: 'What is the primary benefit of using the Memento pattern?',
        options: [
          'It improves application performance',
          'It preserves encapsulation while enabling state restoration',
          'It reduces code complexity',
          'It automatically fixes bugs'
        ],
        correctAnswer: 'b'
      },
      {
        id: 'q4-2',
        type: 'mcq',
        question: 'In a real project, when would you most likely use the Memento pattern?',
        options: [
          'When implementing undo/redo functionality',
          'When creating a singleton instance',
          'When sorting a large dataset',
          'When connecting to a database'
        ],
        correctAnswer: 'a'
      },
      {
        id: 'fill4-1',
        type: 'fill-blank',
        question: 'The Memento pattern is a _____ pattern that preserves encapsulation.',
        placeholder: 'behavioral / structural / creational',
        correctAnswer: 'behavioral'
      }
    ]
  }
}

// Export all task data
export const ALL_MODULE_TASKS: ModuleTasks[] = [
  PREREQUISITES_TASKS,     // Module 1
  MEMENTO_PATTERN_TASKS,   // Module 2
  REAL_WORLD_TASKS,        // Module 3
  FINAL_ASSESSMENT_TASKS   // Module 4
]

export function getModuleTasks(moduleId: number): ModuleTasks | undefined {
  return ALL_MODULE_TASKS.find(mt => mt.moduleId === moduleId)
}
