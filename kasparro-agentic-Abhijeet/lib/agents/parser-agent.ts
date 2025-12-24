// Parser Agent - Converts raw product data into clean internal model

import type { ProductData, AgentResult } from "../types"

export class ParserAgent {
  private logs: string[] = []
  private startTime = 0

  async execute(rawData: unknown): Promise<AgentResult<ProductData>> {
    this.startTime = Date.now()
    this.logs = []
    this.log("Parser Agent started")

    try {
      this.log("Validating input data structure")

      if (!rawData || typeof rawData !== "object") {
        throw new Error("Invalid input data format")
      }

      const data = rawData as Record<string, unknown>

      this.log("Parsing product name")
      const name = String(data.name || "")

      this.log("Parsing concentration")
      const concentration = data.concentration ? String(data.concentration) : undefined

      this.log("Parsing skin types")
      const skinType = this.parseArray(data.skinType)

      this.log("Parsing key ingredients")
      const keyIngredients = this.parseArray(data.keyIngredients)

      this.log("Parsing benefits")
      const benefits = this.parseArray(data.benefits)

      this.log("Parsing usage instructions")
      const howToUse = String(data.howToUse || "")

      this.log("Parsing side effects")
      const sideEffects = data.sideEffects ? String(data.sideEffects) : undefined

      this.log("Parsing price")
      const price = Number(data.price || 0)

      this.log("Parsing currency")
      const currency = data.currency ? String(data.currency) : "₹"

      const parsedData: ProductData = {
        name,
        concentration,
        skinType,
        keyIngredients,
        benefits,
        howToUse,
        sideEffects,
        price,
        currency,
      }

      this.log("Data parsing completed successfully")
      this.log(`Parsed product: ${name}`)

      return {
        agentName: "ParserAgent",
        timestamp: new Date().toISOString(),
        status: "success",
        data: parsedData,
        logs: this.logs,
        duration: Date.now() - this.startTime,
      }
    } catch (error) {
      this.log(`Error: ${error instanceof Error ? error.message : "Unknown error"}`)

      return {
        agentName: "ParserAgent",
        timestamp: new Date().toISOString(),
        status: "error",
        data: {} as ProductData,
        logs: this.logs,
        duration: Date.now() - this.startTime,
      }
    }
  }

  private parseArray(value: unknown): string[] {
    if (Array.isArray(value)) {
      return value.map(String)
    }
    if (typeof value === "string") {
      return value.split(",").map((item) => item.trim())
    }
    return []
  }

  private log(message: string): void {
    this.logs.push(`[${new Date().toISOString()}] ${message}`)
  }
}
