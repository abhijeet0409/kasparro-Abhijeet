"use client"

import { useState, useEffect } from "react"
import { PlayIcon, FileJsonIcon, FileTextIcon, ActivityIcon, Loader2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Orchestrator, type OrchestrationResult } from "@/lib/agents/orchestrator"
import { GLOWBOOST_PRODUCT } from "@/lib/sample-data"
import type { AgentLog } from "@/lib/types"

export default function HomePage() {
  const [isRunning, setIsRunning] = useState(false)
  const [result, setResult] = useState<OrchestrationResult | null>(null)
  const [logs, setLogs] = useState<AgentLog[]>([])
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (isRunning) {
      const interval = setInterval(() => {
        setProgress((prev) => (prev < 95 ? prev + 5 : prev))
      }, 100)
      return () => clearInterval(interval)
    }
  }, [isRunning])

  const runPipeline = async () => {
    setIsRunning(true)
    setLogs([])
    setProgress(0)
    setResult(null)

    try {
      const orchestrator = new Orchestrator()
      const pipelineResult = await orchestrator.execute(GLOWBOOST_PRODUCT)

      setResult(pipelineResult)
      setLogs(pipelineResult.logs)
      setProgress(100)
    } catch (error) {
      console.error("[v0] Pipeline execution error:", error)
    } finally {
      setIsRunning(false)
    }
  }

  const downloadJSON = (data: unknown, filename: string) => {
    const json = JSON.stringify(data, null, 2)
    const blob = new Blob([json], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/10 to-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-balance">Multi-Agent Content Generation System</h1>
              <p className="text-muted-foreground mt-2">Kasparro Applied AI Engineer Challenge</p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="lg">
                  <FileTextIcon className="mr-2" />
                  View Documentation
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[80vh]">
                <DialogHeader>
                  <DialogTitle>Project Documentation</DialogTitle>
                  <DialogDescription>System architecture and design overview</DialogDescription>
                </DialogHeader>
                <ScrollArea className="h-[60vh] pr-4">
                  <div className="space-y-4 text-sm">
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Problem Statement</h3>
                      <p className="text-muted-foreground">
                        Design a modular agentic automation system that transforms product data into structured,
                        machine-readable content pages through multi-agent orchestration, reusable content logic blocks,
                        and template-based generation.
                      </p>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-semibold text-lg mb-2">Solution Overview</h3>
                      <p className="text-muted-foreground mb-2">
                        This system implements a DAG-based pipeline with specialized agents, each with single
                        responsibility:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                        <li>
                          <strong>ParserAgent:</strong> Validates and transforms raw data into typed ProductData model
                        </li>
                        <li>
                          <strong>QuestionGeneratorAgent:</strong> Creates 17 categorized questions across 6 categories
                        </li>
                        <li>
                          <strong>ContentGeneratorAgent:</strong> Assembles pages using templates and content blocks
                        </li>
                        <li>
                          <strong>Orchestrator:</strong> Coordinates agent execution in a directed acyclic graph
                        </li>
                      </ul>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-semibold text-lg mb-2">System Architecture</h3>
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-medium mb-1">1. Data Layer</h4>
                          <p className="text-muted-foreground text-sm">
                            <code className="bg-muted px-1.5 py-0.5 rounded">lib/types.ts</code> - TypeScript interfaces
                            for ProductData, AgentResult, Question, FAQ, ProductPage, ComparisonPage
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium mb-1">2. Content Logic Layer</h4>
                          <p className="text-muted-foreground text-sm">
                            <code className="bg-muted px-1.5 py-0.5 rounded">lib/content-blocks.ts</code> - 11 reusable
                            content transformation functions: extract-benefits, extract-ingredients,
                            generate-usage-instructions, format-price, compare-ingredients, etc.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium mb-1">3. Template Engine</h4>
                          <p className="text-muted-foreground text-sm">
                            <code className="bg-muted px-1.5 py-0.5 rounded">lib/template-engine.ts</code> - Template
                            definitions and assembly logic for FAQ, Product, and Comparison pages
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium mb-1">4. Agent Layer</h4>
                          <p className="text-muted-foreground text-sm">
                            Each agent in <code className="bg-muted px-1.5 py-0.5 rounded">lib/agents/</code> has
                            defined input/output, logging, and error handling. Agents communicate through typed
                            AgentResult objects.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium mb-1">5. Orchestration Layer</h4>
                          <p className="text-muted-foreground text-sm">
                            <code className="bg-muted px-1.5 py-0.5 rounded">lib/agents/orchestrator.ts</code> - DAG
                            pipeline: Parse → Generate Questions → Create Comparison Product → Generate Pages
                          </p>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-semibold text-lg mb-2">Design Decisions</h3>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                        <li>TypeScript for type safety and better IDE support</li>
                        <li>Functional content blocks for composability and testability</li>
                        <li>Class-based agents for stateful logging and lifecycle management</li>
                        <li>Async/await for pipeline orchestration with error boundaries</li>
                        <li>JSON outputs following strict schemas for machine readability</li>
                      </ul>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-semibold text-lg mb-2">Extensibility</h3>
                      <p className="text-muted-foreground">
                        New content blocks can be added to{" "}
                        <code className="bg-muted px-1.5 py-0.5 rounded">content-blocks.ts</code>. New templates can be
                        registered in <code className="bg-muted px-1.5 py-0.5 rounded">template-engine.ts</code>. New
                        agents can be created by implementing the AgentResult pattern and adding to the orchestrator
                        DAG.
                      </p>
                    </div>
                  </div>
                </ScrollArea>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Control Panel */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ActivityIcon className="size-5" />
                  Control Panel
                </CardTitle>
                <CardDescription>Execute the agentic pipeline</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button onClick={runPipeline} disabled={isRunning} className="w-full" size="lg">
                  {isRunning ? (
                    <>
                      <Loader2Icon className="mr-2 animate-spin" />
                      Running Pipeline...
                    </>
                  ) : (
                    <>
                      <PlayIcon className="mr-2" />
                      Run Content Generation
                    </>
                  )}
                </Button>

                {isRunning && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{progress}%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {result && (
                  <div className="pt-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Status</span>
                      <Badge variant={result.status === "success" ? "default" : "destructive"}>{result.status}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-mono">{result.totalDuration}ms</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Log Entries</span>
                      <span className="font-mono">{logs.length}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Architecture</CardTitle>
                <CardDescription>Multi-agent pipeline overview</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      1
                    </div>
                    <div>
                      <p className="font-medium text-sm">Parser Agent</p>
                      <p className="text-xs text-muted-foreground">Validates & transforms raw data</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      2
                    </div>
                    <div>
                      <p className="font-medium text-sm">Question Generator</p>
                      <p className="text-xs text-muted-foreground">Creates 17 categorized questions</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      3
                    </div>
                    <div>
                      <p className="font-medium text-sm">Content Generator</p>
                      <p className="text-xs text-muted-foreground">Assembles pages via templates</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      4
                    </div>
                    <div>
                      <p className="font-medium text-sm">Orchestrator</p>
                      <p className="text-xs text-muted-foreground">Coordinates DAG execution</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Results */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="logs" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="logs">Agent Logs</TabsTrigger>
                <TabsTrigger value="faq">FAQ Page</TabsTrigger>
                <TabsTrigger value="product">Product Page</TabsTrigger>
                <TabsTrigger value="comparison">Comparison</TabsTrigger>
              </TabsList>

              <TabsContent value="logs" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Pipeline Execution Logs</CardTitle>
                    <CardDescription>Real-time agent activity and status</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[600px]">
                      {logs.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-[300px] text-center">
                          <ActivityIcon className="size-12 text-muted-foreground mb-4" />
                          <p className="text-muted-foreground">No logs yet. Run the pipeline to see agent activity.</p>
                        </div>
                      ) : (
                        <div className="space-y-2 pr-4">
                          {logs.map((log) => (
                            <div
                              key={log.id}
                              className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                            >
                              <Badge
                                variant={
                                  log.level === "success"
                                    ? "default"
                                    : log.level === "error"
                                      ? "destructive"
                                      : "secondary"
                                }
                                className="mt-0.5"
                              >
                                {log.level}
                              </Badge>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-medium text-sm">{log.agentName}</span>
                                  <span className="text-xs text-muted-foreground">
                                    {new Date(log.timestamp).toLocaleTimeString()}
                                  </span>
                                </div>
                                <p className="text-sm text-muted-foreground break-words">{log.message}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </ScrollArea>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="faq">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>FAQ Page Output</CardTitle>
                        <CardDescription>Machine-readable JSON structure</CardDescription>
                      </div>
                      {result && Boolean(result.outputs.faqPage) && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => downloadJSON(result.outputs.faqPage, "faq.json")}
                        >
                          <FileJsonIcon className="mr-2 size-4" />
                          Download JSON
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[600px]">
                      {result?.outputs.faqPage ? (
                        <pre className="text-xs bg-muted p-4 rounded-lg overflow-x-auto">
                          {JSON.stringify(result.outputs.faqPage, null, 2)}
                        </pre>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-[300px] text-center">
                          <FileJsonIcon className="size-12 text-muted-foreground mb-4" />
                          <p className="text-muted-foreground">Run the pipeline to generate FAQ page</p>
                        </div>
                      )}
                    </ScrollArea>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="product">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Product Page Output</CardTitle>
                        <CardDescription>Machine-readable JSON structure</CardDescription>
                      </div>
                      {result && Boolean(result.outputs.productPage) && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => downloadJSON(result.outputs.productPage, "product_page.json")}
                        >
                          <FileJsonIcon className="mr-2 size-4" />
                          Download JSON
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[600px]">
                      {result?.outputs.productPage ? (
                        <pre className="text-xs bg-muted p-4 rounded-lg overflow-x-auto">
                          {JSON.stringify(result.outputs.productPage, null, 2)}
                        </pre>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-[300px] text-center">
                          <FileJsonIcon className="size-12 text-muted-foreground mb-4" />
                          <p className="text-muted-foreground">Run the pipeline to generate product page</p>
                        </div>
                      )}
                    </ScrollArea>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="comparison">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Comparison Page Output</CardTitle>
                        <CardDescription>Machine-readable JSON structure</CardDescription>
                      </div>
                      {result && Boolean(result.outputs.comparisonPage) && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => downloadJSON(result.outputs.comparisonPage, "comparison_page.json")}
                        >
                          <FileJsonIcon className="mr-2 size-4" />
                          Download JSON
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[600px]">
                      {result?.outputs.comparisonPage ? (
                        <pre className="text-xs bg-muted p-4 rounded-lg overflow-x-auto">
                          {JSON.stringify(result.outputs.comparisonPage, null, 2)}
                        </pre>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-[300px] text-center">
                          <FileJsonIcon className="size-12 text-muted-foreground mb-4" />
                          <p className="text-muted-foreground">Run the pipeline to generate comparison page</p>
                        </div>
                      )}
                    </ScrollArea>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  )
}
