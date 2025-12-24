// Content Generator Agent - Assembles content using templates and blocks

import type { ProductData, Question, AgentResult } from "../types"
import { TemplateEngine } from "../template-engine"

export class ContentGeneratorAgent {
  private logs: string[] = []
  private startTime = 0

  async execute<T>(
    templateName: string,
    product: ProductData,
    additionalData?: { questions?: Question[]; comparisonProduct?: ProductData },
  ): Promise<AgentResult<T>> {
    this.startTime = Date.now()
    this.logs = []
    this.log(`Content Generator Agent started for template: ${templateName}`)

    try {
      this.log("Initializing template engine")
      const engine = new TemplateEngine(templateName)

      let content: unknown

      if (templateName === "faq-page") {
        this.log("Assembling FAQ page")
        if (!additionalData?.questions) {
          throw new Error("Questions required for FAQ page")
        }
        content = engine.assembleFAQPage(product, additionalData.questions)
      } else if (templateName === "product-page") {
        this.log("Assembling product page")
        content = engine.assembleProductPage(product)
      } else if (templateName === "comparison-page") {
        this.log("Assembling comparison page")
        if (!additionalData?.comparisonProduct) {
          throw new Error("Comparison product required for comparison page")
        }
        content = engine.assembleComparisonPage(product, additionalData.comparisonProduct)
      } else {
        throw new Error(`Unknown template: ${templateName}`)
      }

      this.log("Content assembly completed successfully")

      return {
        agentName: "ContentGeneratorAgent",
        timestamp: new Date().toISOString(),
        status: "success",
        data: content as T,
        logs: this.logs,
        duration: Date.now() - this.startTime,
      }
    } catch (error) {
      this.log(`Error: ${error instanceof Error ? error.message : "Unknown error"}`)

      return {
        agentName: "ContentGeneratorAgent",
        timestamp: new Date().toISOString(),
        status: "error",
        data: {} as T,
        logs: this.logs,
        duration: Date.now() - this.startTime,
      }
    }
  }

  private log(message: string): void {
    this.logs.push(`[${new Date().toISOString()}] ${message}`)
  }
}
