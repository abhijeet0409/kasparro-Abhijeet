// Template Engine - Defines page templates and their assembly logic

import type { Template, ProductData, FAQItem, ProductPageContent, ComparisonPageContent, Question } from "./types"
import { executeContentBlock } from "./content-blocks"

export const templates: Record<string, Template> = {
  "faq-page": {
    name: "FAQ Page Template",
    type: "faq",
    requiredBlocks: [
      "extract-benefits",
      "extract-ingredients",
      "generate-usage-instructions",
      "generate-safety-warnings",
    ],
    schema: {
      title: "string",
      description: "string",
      faqs: "array",
    },
  },
  "product-page": {
    name: "Product Page Template",
    type: "product-page",
    requiredBlocks: [
      "generate-product-description",
      "extract-benefits",
      "extract-ingredients",
      "generate-ingredient-details",
      "generate-benefits-detailed",
      "generate-usage-instructions",
      "generate-safety-warnings",
      "format-price",
    ],
    schema: {
      title: "string",
      subtitle: "string",
      description: "string",
      keyFeatures: "array",
      ingredients: "array",
      benefits: "array",
      usage: "object",
      safetyInfo: "object",
      pricing: "object",
    },
  },
  "comparison-page": {
    name: "Comparison Page Template",
    type: "comparison-page",
    requiredBlocks: ["compare-ingredients", "compare-price", "format-price"],
    schema: {
      title: "string",
      subtitle: "string",
      products: "array",
      comparisonTable: "array",
      recommendation: "object",
    },
  },
}

export class TemplateEngine {
  private template: Template

  constructor(templateName: string) {
    this.template = templates[templateName]
    if (!this.template) {
      throw new Error(`Template "${templateName}" not found`)
    }
  }

  assembleFAQPage(
    product: ProductData,
    questions: Question[],
  ): { title: string; description: string; faqs: FAQItem[] } {
    // Select top 5 questions
    const topQuestions = questions.slice(0, 5)

    const faqs: FAQItem[] = topQuestions.map((q) => {
      let answer = ""

      switch (q.category) {
        case "benefits":
          answer = `${product.name} offers multiple benefits including ${product.benefits.join(", ")}. These benefits work together to improve your skin's overall appearance and health.`
          break
        case "ingredients":
          answer = `${product.name} contains ${product.keyIngredients.join(", ")}. Each ingredient is carefully selected for its proven efficacy in skincare.`
          break
        case "usage":
          answer = `${product.howToUse} Use consistently for best results.`
          break
        case "safety":
          answer = `${product.sideEffects || "Generally well-tolerated."} Always perform a patch test before first use.`
          break
        case "purchase":
          answer = `${product.name} is priced at ${executeContentBlock("format-price", product)}. Available for purchase through authorized retailers.`
          break
        case "comparison":
          answer = `${product.name} stands out with its ${product.concentration || "unique formulation"} and is specifically designed for ${product.skinType.join(" and ")} skin types.`
          break
        default:
          answer = `${product.name} is formulated with ${product.keyIngredients.join(", ")} to provide ${product.benefits.join(", ")}.`
      }

      return {
        question: q.question,
        answer,
        category: q.category,
      }
    })

    return {
      title: `Frequently Asked Questions - ${product.name}`,
      description: `Get answers to common questions about ${product.name}`,
      faqs,
    }
  }

  assembleProductPage(product: ProductData): ProductPageContent {
    return {
      title: product.name,
      subtitle: product.concentration || "Premium Skincare Solution",
      description: executeContentBlock("generate-product-description", product) as string,
      keyFeatures: [
        `${product.concentration || "Advanced formula"}`,
        `Suitable for ${product.skinType.join(" & ")} skin`,
        `${product.keyIngredients.length}+ active ingredients`,
        "Dermatologist tested",
      ],
      ingredients: executeContentBlock("generate-ingredient-details", product) as {
        name: string
        description: string
      }[],
      benefits: executeContentBlock("generate-benefits-detailed", product) as { title: string; description: string }[],
      usage: {
        title: "How to Use",
        steps: executeContentBlock("generate-usage-instructions", product) as string[],
      },
      safetyInfo: {
        title: "Safety Information",
        warnings: executeContentBlock("generate-safety-warnings", product) as string[],
      },
      pricing: {
        price: product.price,
        currency: product.currency || "₹",
        formattedPrice: executeContentBlock("format-price", product) as string,
      },
      suitableFor: executeContentBlock("extract-skin-types", product) as string[],
    }
  }

  assembleComparisonPage(productA: ProductData, productB: ProductData): ComparisonPageContent {
    return {
      title: "Product Comparison",
      subtitle: `${productA.name} vs ${productB.name}`,
      products: [
        {
          id: "product-a",
          name: productA.name,
          concentration: productA.concentration,
          price: productA.price,
          currency: productA.currency || "₹",
          formattedPrice: executeContentBlock("format-price", productA) as string,
          keyIngredients: productA.keyIngredients,
          benefits: productA.benefits,
          skinType: productA.skinType,
          rating: 4.5,
          bestFor: productA.benefits[0],
        },
        {
          id: "product-b",
          name: productB.name,
          concentration: productB.concentration,
          price: productB.price,
          currency: productB.currency || "₹",
          formattedPrice: executeContentBlock("format-price", productB) as string,
          keyIngredients: productB.keyIngredients,
          benefits: productB.benefits,
          skinType: productB.skinType,
          rating: 4.2,
          bestFor: productB.benefits[0],
        },
      ],
      comparisonTable: [
        {
          attribute: "Price",
          values: {
            "product-a": executeContentBlock("format-price", productA) as string,
            "product-b": executeContentBlock("format-price", productB) as string,
          },
        },
        {
          attribute: "Active Concentration",
          values: {
            "product-a": productA.concentration || "Standard",
            "product-b": productB.concentration || "Standard",
          },
        },
        {
          attribute: "Key Ingredients",
          values: {
            "product-a": productA.keyIngredients.join(", "),
            "product-b": productB.keyIngredients.join(", "),
          },
        },
        {
          attribute: "Suitable For",
          values: {
            "product-a": productA.skinType.join(", "),
            "product-b": productB.skinType.join(", "),
          },
        },
        {
          attribute: "Main Benefits",
          values: {
            "product-a": productA.benefits.join(", "),
            "product-b": productB.benefits.join(", "),
          },
        },
      ],
      recommendation: {
        winner: productA.price < productB.price ? productA.name : productB.name,
        reason:
          productA.price < productB.price
            ? `${productA.name} offers better value with a lower price point while maintaining quality ingredients.`
            : `${productB.name} provides excellent value despite a higher price, with superior formulation.`,
      },
    }
  }
}
