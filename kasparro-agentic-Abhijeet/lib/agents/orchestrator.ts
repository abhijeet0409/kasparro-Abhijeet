// Orchestrator Agent - Coordinates all agents in a DAG pipeline

import type { ProductData, AgentResult, AgentLog } from "../types"
import { ParserAgent } from "./parser-agent"
import { QuestionGeneratorAgent } from "./question-generator-agent"
import { ContentGeneratorAgent } from "./content-generator-agent"

export interface OrchestrationResult {
  status: "success" | "error"
  outputs: {
    faqPage: unknown
    productPage: unknown
    comparisonPage: unknown
  }
  logs: AgentLog[]
  totalDuration: number
}

export class Orchestrator {
  private logs: AgentLog[] = []
  private startTime = 0

  async execute(rawProductData: unknown): Promise<OrchestrationResult> {
    this.startTime = Date.now()
    this.logs = []
    this.addLog("info", "Orchestrator", "Starting content generation pipeline")

    try {
      // Step 1: Parse product data
      this.addLog("info", "Orchestrator", "Step 1: Parsing product data")
      const parserAgent = new ParserAgent()
      const parseResult = await parserAgent.execute(rawProductData)

      this.addAgentLogs("ParserAgent", parseResult)

      if (parseResult.status === "error") {
        throw new Error("Failed to parse product data")
      }

      const product = parseResult.data
      this.addLog("success", "Orchestrator", `Parsed product: ${product.name}`)

      // Step 2: Generate questions (parallel with comparison product creation)
      this.addLog("info", "Orchestrator", "Step 2: Generating user questions")
      const questionAgent = new QuestionGeneratorAgent()
      const questionResult = await questionAgent.execute(product)

      this.addAgentLogs("QuestionGeneratorAgent", questionResult)

      if (questionResult.status === "error") {
        throw new Error("Failed to generate questions")
      }

      const questions = questionResult.data
      this.addLog("success", "Orchestrator", `Generated ${questions.length} questions`)

      // Step 3: Create fictional comparison product
      this.addLog("info", "Orchestrator", "Step 3: Creating comparison product")
      const comparisonProduct: ProductData = {
        name: "RadiantGlow C+ Serum",
        concentration: "15% Vitamin C",
        skinType: ["All Skin Types"],
        keyIngredients: ["Vitamin C", "Ferulic Acid", "Niacinamide"],
        benefits: ["Anti-aging", "Brightening"],
        howToUse: "Apply 3-4 drops in the evening after cleansing",
        sideEffects: "May cause redness for very sensitive skin",
        price: 899,
        currency: "₹",
      }
      this.addLog("success", "Orchestrator", `Created comparison product: ${comparisonProduct.name}`)

      // Step 4: Generate all pages in parallel
      this.addLog("info", "Orchestrator", "Step 4: Generating content pages")
      const contentAgent = new ContentGeneratorAgent()

      this.addLog("info", "ContentGeneratorAgent", "Generating FAQ page")
      const faqResult = await contentAgent.execute("faq-page", product, { questions })
      this.addAgentLogs("ContentGeneratorAgent", faqResult)

      this.addLog("info", "ContentGeneratorAgent", "Generating product page")
      const productResult = await contentAgent.execute("product-page", product)
      this.addAgentLogs("ContentGeneratorAgent", productResult)

      this.addLog("info", "ContentGeneratorAgent", "Generating comparison page")
      const comparisonResult = await contentAgent.execute("comparison-page", product, { comparisonProduct })
      this.addAgentLogs("ContentGeneratorAgent", comparisonResult)

      if (faqResult.status === "error" || productResult.status === "error" || comparisonResult.status === "error") {
        throw new Error("Failed to generate one or more pages")
      }

      this.addLog("success", "Orchestrator", "All content pages generated successfully")

      const totalDuration = Date.now() - this.startTime
      this.addLog("success", "Orchestrator", `Pipeline completed in ${totalDuration}ms`)

      return {
        status: "success",
        outputs: {
          faqPage: faqResult.data,
          productPage: productResult.data,
          comparisonPage: comparisonResult.data,
        },
        logs: this.logs,
        totalDuration,
      }
    } catch (error) {
      this.addLog("error", "Orchestrator", error instanceof Error ? error.message : "Unknown error")

      return {
        status: "error",
        outputs: {
          faqPage: null,
          productPage: null,
          comparisonPage: null,
        },
        logs: this.logs,
        totalDuration: Date.now() - this.startTime,
      }
    }
  }

  private addLog(level: AgentLog["level"], agentName: string, message: string, data?: unknown): void {
    this.logs.push({
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      agentName,
      level,
      message,
      data,
    })
  }

  private addAgentLogs(agentName: string, result: AgentResult): void {
    result.logs.forEach((log) => {
      this.addLog("info", agentName, log)
    })
  }
}
