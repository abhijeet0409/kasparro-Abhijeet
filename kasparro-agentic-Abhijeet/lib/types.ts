// Core type definitions for the Multi-Agent Content Generation System

export interface ProductData {
  name: string
  concentration?: string
  skinType: string[]
  keyIngredients: string[]
  benefits: string[]
  howToUse: string
  sideEffects?: string
  price: number
  currency?: string
}

export interface Question {
  id: string
  question: string
  category: "informational" | "safety" | "usage" | "purchase" | "comparison" | "ingredients" | "benefits"
  priority: number
}

export interface FAQItem {
  question: string
  answer: string
  category: string
}

export interface ProductPageContent {
  title: string
  subtitle: string
  description: string
  keyFeatures: string[]
  ingredients: {
    name: string
    description: string
  }[]
  benefits: {
    title: string
    description: string
  }[]
  usage: {
    title: string
    steps: string[]
  }
  safetyInfo: {
    title: string
    warnings: string[]
  }
  pricing: {
    price: number
    currency: string
    formattedPrice: string
  }
  suitableFor: string[]
}

export interface ComparisonPageContent {
  title: string
  subtitle: string
  products: {
    id: string
    name: string
    concentration?: string
    price: number
    currency: string
    formattedPrice: string
    keyIngredients: string[]
    benefits: string[]
    skinType: string[]
    rating?: number
    bestFor: string
  }[]
  comparisonTable: {
    attribute: string
    values: Record<string, string>
  }[]
  recommendation: {
    winner: string
    reason: string
  }
}

export interface AgentResult<T = unknown> {
  agentName: string
  timestamp: string
  status: "success" | "error"
  data: T
  logs: string[]
  duration: number
}

type ContentBlockResult = string | string[] | Record<string, unknown>[]

export type ContentBlock = {
  name: string
  description: string
} & (
  | { arity?: 1; execute: (data: ProductData) => ContentBlockResult }
  | { arity: 2; execute: (data: ProductData, comparison: ProductData) => ContentBlockResult }
)

export interface Template {
  name: string
  type: "faq" | "product-page" | "comparison-page"
  requiredBlocks: string[]
  schema: Record<string, unknown>
}

export interface AgentLog {
  id: string
  timestamp: string
  agentName: string
  level: "info" | "success" | "warning" | "error"
  message: string
  data?: unknown
}
