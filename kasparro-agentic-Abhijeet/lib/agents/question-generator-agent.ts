// Question Generator Agent - Generates categorized user questions

import type { ProductData, Question, AgentResult } from "../types"

export class QuestionGeneratorAgent {
  private logs: string[] = []
  private startTime = 0

  async execute(product: ProductData): Promise<AgentResult<Question[]>> {
    this.startTime = Date.now()
    this.logs = []
    this.log("Question Generator Agent started")

    try {
      this.log(`Generating questions for ${product.name}`)

      const questions: Question[] = []
      let idCounter = 1

      // Informational questions (3)
      this.log("Generating informational questions")
      questions.push({
        id: `q${idCounter++}`,
        question: `What is ${product.name}?`,
        category: "informational",
        priority: 1,
      })
      questions.push({
        id: `q${idCounter++}`,
        question: `What makes ${product.name} unique?`,
        category: "informational",
        priority: 2,
      })
      questions.push({
        id: `q${idCounter++}`,
        question: `Who should use ${product.name}?`,
        category: "informational",
        priority: 3,
      })

      // Benefits questions (3)
      this.log("Generating benefits questions")
      questions.push({
        id: `q${idCounter++}`,
        question: `What are the main benefits of ${product.name}?`,
        category: "benefits",
        priority: 1,
      })
      questions.push({
        id: `q${idCounter++}`,
        question: "How long does it take to see results?",
        category: "benefits",
        priority: 2,
      })
      questions.push({
        id: `q${idCounter++}`,
        question: "Can this help with dark spots and pigmentation?",
        category: "benefits",
        priority: 3,
      })

      // Ingredients questions (3)
      this.log("Generating ingredients questions")
      questions.push({
        id: `q${idCounter++}`,
        question: "What are the key ingredients?",
        category: "ingredients",
        priority: 1,
      })
      questions.push({
        id: `q${idCounter++}`,
        question: `Is ${product.concentration || "this concentration"} effective?`,
        category: "ingredients",
        priority: 2,
      })
      questions.push({
        id: `q${idCounter++}`,
        question: "Are the ingredients safe for sensitive skin?",
        category: "ingredients",
        priority: 3,
      })

      // Usage questions (3)
      this.log("Generating usage questions")
      questions.push({
        id: `q${idCounter++}`,
        question: "How do I use this product?",
        category: "usage",
        priority: 1,
      })
      questions.push({
        id: `q${idCounter++}`,
        question: "Can I use this with other skincare products?",
        category: "usage",
        priority: 2,
      })
      questions.push({
        id: `q${idCounter++}`,
        question: "Should I use this in the morning or evening?",
        category: "usage",
        priority: 3,
      })

      // Safety questions (3)
      this.log("Generating safety questions")
      questions.push({
        id: `q${idCounter++}`,
        question: "Are there any side effects?",
        category: "safety",
        priority: 1,
      })
      questions.push({
        id: `q${idCounter++}`,
        question: "Is this safe for pregnant women?",
        category: "safety",
        priority: 2,
      })
      questions.push({
        id: `q${idCounter++}`,
        question: "What should I do if I experience irritation?",
        category: "safety",
        priority: 3,
      })

      // Purchase questions (2)
      this.log("Generating purchase questions")
      questions.push({
        id: `q${idCounter++}`,
        question: "How much does this cost?",
        category: "purchase",
        priority: 1,
      })
      questions.push({
        id: `q${idCounter++}`,
        question: "Where can I buy this product?",
        category: "purchase",
        priority: 2,
      })

      // Comparison questions (1)
      this.log("Generating comparison questions")
      questions.push({
        id: `q${idCounter++}`,
        question: "How does this compare to other vitamin C serums?",
        category: "comparison",
        priority: 1,
      })

      this.log(
        `Generated ${questions.length} questions across ${new Set(questions.map((q) => q.category)).size} categories`,
      )

      return {
        agentName: "QuestionGeneratorAgent",
        timestamp: new Date().toISOString(),
        status: "success",
        data: questions,
        logs: this.logs,
        duration: Date.now() - this.startTime,
      }
    } catch (error) {
      this.log(`Error: ${error instanceof Error ? error.message : "Unknown error"}`)

      return {
        agentName: "QuestionGeneratorAgent",
        timestamp: new Date().toISOString(),
        status: "error",
        data: [],
        logs: this.logs,
        duration: Date.now() - this.startTime,
      }
    }
  }

  private log(message: string): void {
    this.logs.push(`[${new Date().toISOString()}] ${message}`)
  }
}
