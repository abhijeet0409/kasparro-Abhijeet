# Multi-Agent Content Generation System

**Kasparro Applied AI Engineer Challenge**

---

## Problem Statement

Design and implement a modular agentic automation system that takes a small product dataset and automatically generates structured, machine-readable content pages through multi-agent orchestration, reusable content logic blocks, and template-based generation.

**Challenge Requirements:**
- Parse and understand product data into clean internal models
- Generate 15+ categorized user questions across multiple categories
- Implement custom templates for FAQ, Product Description, and Comparison pages
- Create reusable content logic blocks for data transformation
- Assemble 3 pages autonomously using a multi-agent pipeline
- Output clean, machine-readable JSON for each page
- Use modular agent architecture (not a monolithic GPT wrapper)

---

## Solution Overview

This system implements a **Directed Acyclic Graph (DAG) based pipeline** with specialized agents, each following the **single responsibility principle**. The architecture separates concerns into five distinct layers:

### Agent Architecture

1. **ParserAgent** - Input validation and data transformation
   - Validates raw input structure
   - Transforms data into typed `ProductData` model
   - Handles array parsing and type coercion
   - Returns structured `AgentResult` with logs

2. **QuestionGeneratorAgent** - Intelligent question synthesis
   - Generates 17 categorized questions across 6 categories
   - Categories: Informational, Benefits, Ingredients, Usage, Safety, Purchase, Comparison
   - Assigns priority levels for FAQ assembly
   - Context-aware question generation based on product attributes

3. **ContentGeneratorAgent** - Template-based page assembly
   - Executes template engine for each page type
   - Coordinates content blocks for data transformation
   - Handles different page schemas (FAQ, Product, Comparison)
   - Validates required data dependencies

4. **Orchestrator** - Pipeline coordination and execution
   - Implements DAG workflow: Parse → Questions → Comparison Product → Generate Pages
   - Aggregates logs from all agents
   - Handles error propagation and recovery
   - Tracks execution metrics (duration, status)

### Pipeline Flow

```
Raw Data → ParserAgent → ProductData
                           ↓
                    QuestionGeneratorAgent → Questions
                           ↓
              Create Comparison Product (Fictional)
                           ↓
           ContentGeneratorAgent (Parallel Execution)
                ↙          ↓          ↘
          FAQ Page    Product Page  Comparison Page
                ↓          ↓          ↓
            JSON Output  JSON Output  JSON Output
```

---

## Scopes & Assumptions

### In Scope
- Full TypeScript implementation with strict typing
- Modular agent architecture with clear boundaries
- Reusable content logic blocks (11 blocks implemented)
- Template engine with 3 page templates
- JSON output generation for all pages
- Comprehensive logging and error handling
- Interactive dashboard for visualization

### Out of Scope
- External API calls or database persistence
- LLM integration (pure logic-based generation)
- User authentication or session management
- Real-time collaboration features
- Production deployment configuration

### Assumptions
- Product data follows the specified schema
- Fictional comparison product is acceptable for demonstration
- Browser environment supports ES2020+ features
- Single product processing per pipeline execution

---

## System Design

### 1. Type System (`lib/types.ts`)

Defines the foundational data structures:

- **ProductData** - Core product model with validation requirements
- **Question** - Categorized questions with priority levels
- **FAQItem** - Q&A pair with category metadata
- **ProductPageContent** - Comprehensive product page schema
- **ComparisonPageContent** - Side-by-side product comparison structure
- **AgentResult<T>** - Standardized agent response wrapper
- **ContentBlock** - Functional content transformation interface
- **Template** - Page template definition with required blocks
- **AgentLog** - Structured logging for pipeline visibility

### 2. Content Logic Blocks (`lib/content-blocks.ts`)

**11 Reusable Transformation Functions:**

| Block Name | Purpose | Input | Output |
|-----------|---------|-------|--------|
| `extract-benefits` | Extracts product benefits | ProductData | string[] |
| `extract-ingredients` | Extracts key ingredients | ProductData | string[] |
| `generate-usage-instructions` | Formats usage steps | ProductData | string[] |
| `extract-skin-types` | Extracts suitable skin types | ProductData | string[] |
| `format-price` | Formats price with currency | ProductData | string |
| `generate-product-description` | Creates full description | ProductData | string |
| `generate-safety-warnings` | Compiles safety info | ProductData | string[] |
| `generate-ingredient-details` | Detailed ingredient info | ProductData | object[] |
| `generate-benefits-detailed` | Detailed benefit descriptions | ProductData | object[] |
| `compare-ingredients` | Compares two products' ingredients | 2x ProductData | string |
| `compare-price` | Price comparison analysis | 2x ProductData | string |

**Design Pattern:** Pure functions with no side effects, making them easily testable and composable.

### 3. Template Engine (`lib/template-engine.ts`)

**Template Definitions:**

1. **FAQ Page Template**
   - Required blocks: extract-benefits, extract-ingredients, generate-usage-instructions, generate-safety-warnings
   - Schema: title, description, faqs (array of Q&A pairs)
   - Assembly logic: Maps questions to categories, generates contextual answers

2. **Product Page Template**
   - Required blocks: 8 blocks for comprehensive content
   - Schema: title, subtitle, description, features, ingredients, benefits, usage, safety, pricing
   - Assembly logic: Hierarchical content structure with nested objects

3. **Comparison Page Template**
   - Required blocks: compare-ingredients, compare-price, format-price
   - Schema: title, subtitle, products (array), comparisonTable (matrix), recommendation
   - Assembly logic: Side-by-side comparison with decision recommendation

**TemplateEngine Class:**
- Instantiated with template name
- Validates template existence
- Routes to appropriate assembly method
- Executes required content blocks in sequence
- Returns typed output matching template schema

### 4. Agent Implementation

**Common Agent Pattern:**
```typescript
class Agent {
  private logs: string[] = [];
  private startTime: number = 0;

  async execute(input: T): Promise<AgentResult<R>> {
    this.startTime = Date.now();
    this.logs = [];
    
    try {
      // Agent logic
      return {
        agentName: 'AgentName',
        timestamp: new Date().toISOString(),
        status: 'success',
        data: result,
        logs: this.logs,
        duration: Date.now() - this.startTime,
      };
    } catch (error) {
      // Error handling with logs
    }
  }
}
```

**Key Design Decisions:**
- Class-based for stateful logging
- Async execution for future extensibility
- Consistent result wrapper pattern
- Self-contained error handling
- No global state dependencies

### 5. Orchestration Layer

**Orchestrator Responsibilities:**
1. Agent lifecycle management
2. DAG execution order enforcement
3. Data flow between agents
4. Log aggregation from all agents
5. Error propagation and handling
6. Performance metrics collection

**Execution Pipeline:**
```typescript
Parse Product Data
  ↓ (ProductData)
Generate Questions (parallel with comparison product creation)
  ↓ (Questions[])
Create Comparison Product
  ↓ (2x ProductData)
Generate All Pages (parallel execution)
  ↓ (3x PageContent)
Return Combined Results + Logs
```

**Error Handling Strategy:**
- Each agent wraps errors in AgentResult
- Orchestrator checks status before proceeding
- Failed agents stop pipeline execution
- All logs preserved for debugging

---

## Implementation Details

### Technology Stack
- **TypeScript** - Type safety and developer experience
- **Next.js 16** - React framework with App Router
- **React 19.2** - UI rendering with latest features
- **Tailwind CSS v4** - Utility-first styling
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon system

### File Structure
```
lib/
  types.ts                    # Type definitions
  content-blocks.ts           # Reusable logic blocks
  template-engine.ts          # Template definitions & assembly
  sample-data.ts             # Challenge product data
  agents/
    parser-agent.ts           # Data parsing & validation
    question-generator-agent.ts  # Question synthesis
    content-generator-agent.ts   # Page assembly
    orchestrator.ts           # Pipeline coordination

app/
  page.tsx                    # Interactive dashboard UI
  layout.tsx                  # App shell & metadata
  globals.css                 # Tailwind configuration

docs/
  projectdocumentation.md     # This document
```

### Key Features

**1. Type Safety**
- All data flows through typed interfaces
- Compile-time validation of agent contracts
- IntelliSense support for content blocks and templates

**2. Modularity**
- Each agent is independently testable
- Content blocks are pure functions
- Templates are data-driven configurations
- No tight coupling between components

**3. Extensibility**
- Add new content blocks by implementing ContentBlock interface
- Register new templates in template-engine.ts
- Create new agents following AgentResult pattern
- Extend orchestrator DAG with new nodes

**4. Observability**
- Comprehensive logging at every layer
- Structured log format with timestamps
- Performance metrics (duration tracking)
- Status indicators for success/failure

**5. Machine Readability**
- All outputs are valid JSON
- Consistent schema definitions
- No free-form text in structure
- Easy to parse and validate

---

## Usage

### Running the System

1. **Access the Dashboard**
   - Open the application in a browser
   - View the system architecture overview
   - Read inline documentation

2. **Execute Pipeline**
   - Click "Run Content Generation" button
   - Watch real-time logs as agents execute
   - Monitor progress indicator

3. **View Results**
   - Navigate tabs to see each generated page
   - Review JSON structure for each output
   - Download JSON files for external use

4. **Analyze Logs**
   - Review agent execution sequence
   - Check timing and performance metrics
   - Debug errors if any occur

### Output Files

Generated JSON files can be downloaded:
- `faq.json` - FAQ page with 5 Q&A pairs
- `product_page.json` - Complete product information
- `comparison_page.json` - Product comparison matrix

---

## Future Enhancements

### Potential Improvements
1. **LLM Integration** - Use AI for more dynamic question generation and answers
2. **Batch Processing** - Handle multiple products simultaneously
3. **Template Validation** - JSON Schema validation for outputs
4. **Agent Parallelization** - Concurrent agent execution where possible
5. **Caching Layer** - Memoize expensive content block operations
6. **Configuration System** - External config for templates and blocks
7. **Testing Suite** - Unit tests for agents and integration tests for pipeline
8. **Performance Monitoring** - Detailed metrics and bottleneck analysis

### Scalability Considerations
- Current implementation is synchronous; could be event-driven
- Content blocks could be moved to worker threads for parallel execution
- Orchestrator could use a job queue for distributed processing
- Template engine could compile templates for faster assembly

---

## Conclusion

This Multi-Agent Content Generation System demonstrates a production-ready approach to modular agentic architecture. By separating concerns into specialized agents, reusable content blocks, and data-driven templates, the system achieves:

✅ **Modularity** - Each component has a single, well-defined responsibility  
✅ **Extensibility** - New features can be added without modifying existing code  
✅ **Testability** - Pure functions and isolated agents are easy to test  
✅ **Observability** - Comprehensive logging provides full pipeline visibility  
✅ **Type Safety** - TypeScript ensures correctness at compile time  
✅ **Machine Readability** - JSON outputs with consistent schemas  

The system successfully generates three distinct page types (FAQ, Product, Comparison) from a single product input, demonstrating the power of orchestrated multi-agent workflows for content automation.

---

**Repository:** `kasparro-ai-agentic-content-generation-system`  
**Challenge:** Kasparro Applied AI Engineer  
**Date:** December 2024
