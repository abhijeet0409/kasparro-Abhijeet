// Reusable Content Logic Blocks - Transform product data into structured content

import type { ProductData, ContentBlock } from "./types"

export const contentBlocks: Record<string, ContentBlock> = {
  "extract-benefits": {
    name: "Extract Benefits Block",
    description: "Extracts and formats product benefits",
    execute: (data: ProductData): string[] => {
      return data.benefits.map((benefit) => benefit.trim())
    },
  },

  "extract-ingredients": {
    name: "Extract Ingredients Block",
    description: "Extracts key ingredients from product data",
    execute: (data: ProductData): string[] => {
      return data.keyIngredients.map((ingredient) => ingredient.trim())
    },
  },

  "generate-usage-instructions": {
    name: "Generate Usage Instructions Block",
    description: "Converts usage text into structured steps",
    execute: (data: ProductData): string[] => {
      // Split usage instructions into actionable steps
      const usage = data.howToUse
      return [usage]
    },
  },

  "extract-skin-types": {
    name: "Extract Skin Types Block",
    description: "Extracts suitable skin types",
    execute: (data: ProductData): string[] => {
      return data.skinType.map((type) => type.trim())
    },
  },

  "format-price": {
    name: "Format Price Block",
    description: "Formats price with currency symbol",
    execute: (data: ProductData): string => {
      const currency = data.currency || "₹"
      return `${currency}${data.price.toLocaleString()}`
    },
  },

  "generate-product-description": {
    name: "Generate Product Description Block",
    description: "Creates a comprehensive product description",
    execute: (data: ProductData): string => {
      const concentration = data.concentration ? ` with ${data.concentration}` : ""
      const benefits = data.benefits.join(", ")
      return `${data.name}${concentration} is a premium skincare solution designed for ${data.skinType.join(" and ")} skin. This powerful formula helps with ${benefits}, delivering visible results.`
    },
  },

  "generate-safety-warnings": {
    name: "Generate Safety Warnings Block",
    description: "Extracts and formats safety information",
    execute: (data: ProductData): string[] => {
      const warnings: string[] = []
      if (data.sideEffects) {
        warnings.push(data.sideEffects)
      }
      warnings.push("For external use only")
      warnings.push("Perform a patch test before first use")
      warnings.push("Discontinue use if irritation occurs")
      return warnings
    },
  },

  "generate-ingredient-details": {
    name: "Generate Ingredient Details Block",
    description: "Creates detailed ingredient information",
    execute: (data: ProductData): { name: string; description: string }[] => {
      const ingredientDescriptions: Record<string, string> = {
        "Vitamin C": "A powerful antioxidant that brightens skin tone and reduces dark spots",
        "Hyaluronic Acid": "Deeply hydrates and plumps the skin, reducing the appearance of fine lines",
      }

      return data.keyIngredients.map((ingredient) => ({
        name: ingredient,
        description: ingredientDescriptions[ingredient] || `${ingredient} provides essential skincare benefits`,
      }))
    },
  },

  "generate-benefits-detailed": {
    name: "Generate Detailed Benefits Block",
    description: "Creates detailed benefit descriptions",
    execute: (data: ProductData): { title: string; description: string }[] => {
      const benefitDetails: Record<string, string> = {
        Brightening: "Visibly illuminates your complexion for a radiant, even-toned glow",
        "Fades dark spots": "Targets hyperpigmentation and reduces the appearance of dark spots over time",
      }

      return data.benefits.map((benefit) => ({
        title: benefit,
        description: benefitDetails[benefit] || `Helps improve your skin by providing ${benefit.toLowerCase()} effects`,
      }))
    },
  },

  "compare-ingredients": {
    arity: 2,
    name: "Compare Ingredients Block",
    description: "Compares ingredients between two products",
    execute: (dataA: ProductData, dataB: ProductData): string => {
      const ingredientsA = new Set(dataA.keyIngredients)
      const ingredientsB = new Set(dataB.keyIngredients)

      const common = dataA.keyIngredients.filter((ing) => ingredientsB.has(ing))
      const uniqueA = dataA.keyIngredients.filter((ing) => !ingredientsB.has(ing))
      const uniqueB = dataB.keyIngredients.filter((ing) => !ingredientsA.has(ing))

      return `Common: ${common.join(", ") || "None"}. ${dataA.name} unique: ${uniqueA.join(", ") || "None"}. ${dataB.name} unique: ${uniqueB.join(", ") || "None"}.`
    },
  },

  "compare-price": {
    arity: 2,
    name: "Compare Price Block",
    description: "Compares prices between products",
    execute: (dataA: ProductData, dataB: ProductData): string => {
      if (dataA.price < dataB.price) {
        const diff = dataB.price - dataA.price
        return `${dataA.name} is ${dataA.currency || "₹"}${diff} cheaper than ${dataB.name}`
      } else if (dataB.price < dataA.price) {
        const diff = dataA.price - dataB.price
        return `${dataB.name} is ${dataB.currency || "₹"}${diff} cheaper than ${dataA.name}`
      }
      return "Both products are priced equally"
    },
  },
}

export function executeContentBlock(blockName: string, product: ProductData, comparison?: ProductData): unknown {
  const block = contentBlocks[blockName]
  if (!block) {
    throw new Error(`Content block "${blockName}" not found`)
  }
  if (block.arity === 2) {
    if (!comparison) throw new Error(`Content block "${blockName}" requires a comparison product`)
    return block.execute(product, comparison)
  }
  return block.execute(product)
}
