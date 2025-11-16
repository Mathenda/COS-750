// Reusable quiz component builders
import type { QuizQuestion } from '../data/taskData'

/**
 * Renders a multiple choice question
 */
export function renderMCQ(question: QuizQuestion, accentColor: string, rgba: string, questionNumber?: number): string {
  if (!question.options || question.options.length === 0) {
    console.error(`MCQ question ${question.id} has no options`)
    return ''
  }

  const answers = ['a', 'b', 'c', 'd']
  // Extract question number from ID (e.g., 'q2-1' -> '1') or use provided number
  const qNum = questionNumber ?? (question.id.includes('-') ? question.id.split('-')[1] : question.id.replace(/\D/g, ''))
  
  return `
    <div id="question-${question.id}" class="mb-6 p-4 rounded" style="background: rgba(10, 14, 39, 0.6); border-left: 4px solid ${accentColor};">
      <p class="text-sm font-semibold mb-3" style="color: #cccccc;">
        <span style="color: ${accentColor};">Q${qNum}.</span> ${question.question}
      </p>
      <div class="space-y-2">
        ${question.options.map((option, idx) => `
          <div 
            data-question="${question.id}" 
            data-answer="${answers[idx]}" 
            class="p-3 rounded cursor-pointer border-2 transition-all hover:bg-opacity-20" 
            style="background: ${rgba.replace('0.3', '0.05')}; border-color: ${accentColor};" 
            onclick="selectAnswer('${question.id}', '${answers[idx]}')"
          >
            <span class="text-sm mono-font" style="color: #cccccc;">${answers[idx].toUpperCase()}) ${option}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `
}

/**
 * Renders a fill-in-the-blank question
 */
export function renderFillBlank(question: QuizQuestion, accentColor: string, questionNumber?: number): string {
  const qNum = questionNumber ?? (question.id.includes('-') ? question.id.split('-')[1] : question.id.replace(/\D/g, ''))
  return `
    <div id="question-${question.id}" class="mb-4 p-4 rounded" style="background: rgba(10, 14, 39, 0.6); border-left: 4px solid ${accentColor};">
      <p class="text-sm mono-font mb-3" style="color: #cccccc;">
        <span style="color: ${accentColor};">Q${qNum}.</span> ${question.question}
      </p>
      <input 
        type="text" 
        id="${question.id}"
        class="w-full px-3 py-2 rounded mono-font text-sm"
        style="background: ${accentColor.replace('#', 'rgba(').replace(')', ', 0.1)')}; border: 2px solid ${accentColor}; color: #cccccc;"
        placeholder="${question.placeholder || 'Type your answer...'}"
        oninput="checkFillBlank('${question.id}')"
      />
    </div>
  `
}

/**
 * Renders an inline fill-in-the-blank question (embedded in text)
 */
export function renderInlineFillBlank(question: QuizQuestion, accentColor: string, rgba: string): string {
  return `
    <div id="question-${question.id}" class="mb-4 p-4 rounded" style="background: rgba(10, 14, 39, 0.6); border-left: 4px solid ${accentColor};">
      <p class="text-sm mono-font mb-3" style="color: #cccccc; line-height: 1.8;">
        ${question.question} <input 
          id="${question.id}" 
          type="text" 
          placeholder="${question.placeholder || '___________'}"
          class="inline-block px-3 py-1 rounded mono-font text-sm"
          style="background: ${rgba.replace('0.3', '0.1')}; border: 2px solid ${accentColor}; color: #ffffff; width: 150px;"
          oninput="checkFillBlank('${question.id}')"
        />
      </p>
    </div>
  `
}

/**
 * Renders a code completion question
 */
export function renderCodeQuestion(question: QuizQuestion, accentColor: string): string {
  return `
    <div id="question-${question.id}" class="mb-4 p-4 rounded" style="background: rgba(10, 14, 39, 0.6); border-left: 4px solid ${accentColor};">
      <p class="text-sm font-semibold mb-2" style="color: #cccccc;">${question.question}</p>
      ${question.hint ? `
        <div class="mb-3">
          <button 
            class="text-xs mono-font flex items-center gap-2 hover:opacity-80 transition-opacity"
            style="color: #999; background: none; border: none; cursor: pointer; padding: 0;"
            onclick="toggleHint('hint-${question.id}')"
          >
            <span id="toggle-hint-${question.id}">▸</span>
            <span>💡 Show Hint</span>
          </button>
          <div id="hint-${question.id}" class="mt-2 p-2 rounded text-xs mono-font" style="display: none; background: rgba(0, 255, 136, 0.1); color: #00ff88;">
            ${question.hint}
          </div>
        </div>
      ` : ''}
      ${question.codeSnippet ? `
        <div class="mb-3 p-3 rounded" style="background: rgba(0, 0, 0, 0.5); border: 1px solid ${accentColor};">
          <pre class="text-xs mono-font" style="color: #99ccff; line-height: 1.6;">${question.codeSnippet}</pre>
        </div>
      ` : ''}
      <div class="p-3 rounded" style="background: rgba(0, 0, 0, 0.3);">
        <input 
          id="${question.id}"
          type="text" 
          placeholder="${question.placeholder || 'method'}"
          class="w-full px-3 py-2 rounded mono-font text-sm"
          style="background: ${accentColor.replace('#', 'rgba(').replace(')', ', 0.1)')}; border: 2px solid ${accentColor}; color: #ffffff;"
          oninput="checkCode('${question.id}')"
        />
      </div>
    </div>
  `
}

/**
 * Renders a complete quiz section with all questions
 */
export function renderQuiz(
  questions: QuizQuestion[], 
  moduleNumber: number,
  accentColor: string,
  rgba: string,
  submitFunctionName: string
): string {
  // Group questions by type
  const mcqs = questions.filter(q => q.type === 'mcq')
  const fillBlanks = questions.filter(q => q.type === 'fill-blank')
  const codeQuestions = questions.filter(q => q.type === 'code')

  let quizHtml = '<div class="space-y-6">'
  let questionCounter = 1

  // Render MCQs
  if (mcqs.length > 0) {
    quizHtml += `
      <div>
        <h4 class="text-lg font-bold cyber-font mb-4" style="color: ${accentColor}; letter-spacing: 2px;">MULTIPLE_CHOICE</h4>
        ${mcqs.map(q => renderMCQ(q, accentColor, rgba, questionCounter++)).join('')}
      </div>
    `
  }

  // Render Fill-in-the-Blank questions
  if (fillBlanks.length > 0) {
    quizHtml += `
      <div>
        <h4 class="text-lg font-bold cyber-font mb-4" style="color: ${accentColor}; letter-spacing: 2px;">FILL_IN_BLANK</h4>
        ${fillBlanks.map(q => {
          const qNum = questionCounter++
          // If question contains placeholder pattern, use inline style
          if (q.question.includes('_____') || q.placeholder === '___________') {
            return renderInlineFillBlank(q, accentColor, rgba)
          }
          return renderFillBlank(q, accentColor, qNum)
        }).join('')}
      </div>
    `
  }

  // Render Code Completion questions
  if (codeQuestions.length > 0) {
    quizHtml += `
      <div>
        <h4 class="text-lg font-bold cyber-font mb-4" style="color: ${accentColor}; letter-spacing: 2px;">CODE_COMPLETION</h4>
        ${codeQuestions.map(q => renderCodeQuestion(q, accentColor)).join('')}
      </div>
    `
  }

  // Add submit button
  quizHtml += `
    <div class="flex justify-center">
      <button 
        onclick="${submitFunctionName}()"
        class="px-8 py-3 rounded cyber-font font-bold text-lg"
        style="background: linear-gradient(135deg, ${accentColor}, #ff006e); color: #ffffff; box-shadow: 0 0 20px ${rgba}; border: 2px solid ${accentColor};"
      >
        SUBMIT_QUIZ &gt;&gt;
      </button>
    </div>

    <!-- Results Area -->
    <div id="quiz-results-module${moduleNumber}" class="hidden"></div>
  </div>
  `

  return quizHtml
}

/**
 * Creates a quiz submit function for a module
 */
export function createQuizSubmitFunction(
  moduleNumber: number, 
  questions: QuizQuestion[],
  taskId: string,
  passMessage: string
): string {
  // Build correct answers object
  const correctAnswers: Record<string, string> = {}
  questions.forEach(q => {
    correctAnswers[q.id] = q.correctAnswer
  })

  return `
    ;(window as any).submitQuizModule${moduleNumber} = () => {
      const correctAnswers = ${JSON.stringify(correctAnswers, null, 6)}
      ;(window as any).submitQuizGeneric(${moduleNumber}, correctAnswers, '${taskId}', '${passMessage}')
    }
  `
}
