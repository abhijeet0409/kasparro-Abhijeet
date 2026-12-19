# Kasparro – Multi-Agent Content Generation System

## 📌 Assignment Overview
This repository contains my solution for the **Kasparro – Applied AI Engineer Challenge**, focused on designing a **modular, agentic automation system** that generates structured, machine-readable content pages from a limited product dataset.

The goal of this assignment is **system design and agent orchestration**, not content writing or UI development.

---

## 🎯 Objective
To design and implement a **multi-agent content generation pipeline** that:
- Consumes a fixed product dataset
- Applies reusable content logic and templates
- Produces multiple structured content pages
- Outputs **clean JSON only**
- Runs entirely through **agents**, not a monolithic script

---

## 📦 Input Data
The system operates strictly on the provided product data:

- **Product Name:** GlowBoost Vitamin C Serum  
- **Concentration:** 10% Vitamin C  
- **Skin Type:** Oily, Combination  
- **Key Ingredients:** Vitamin C, Hyaluronic Acid  
- **Benefits:** Brightening, Fades dark spots  
- **How to Use:** Apply 2–3 drops in the morning before sunscreen  
- **Side Effects:** Mild tingling for sensitive skin  
- **Price:** ₹699  

❗ No external facts, assumptions, or research are added.

---

## 🧠 System Design Highlights

### 🔹 Agent-Based Architecture
Each agent has:
- A **single responsibility**
- Clear **input and output**
- No shared global state

### 🔹 Core Agents
- **Data Parsing Agent** – Normalizes raw product data into an internal model  
- **Question Generation Agent** – Generates categorized user questions  
- **Content Logic Agents** – Apply reusable transformation rules  
- **Template Agents** – Assemble structured pages using defined templates  
- **Orchestrator Agent** – Manages execution flow and agent communication  

### 🔹 Orchestration Model
- Step-based pipeline / DAG
- Orchestrator → Worker agents
- Deterministic, extensible flow

---

## 🧩 Reusable Content Logic Blocks
Examples of logic modules:
- `generate_benefits_block`
- `extract_usage_block`
- `safety_considerations_block`
- `ingredient_comparison_block`
- `price_comparison_block`

These blocks are template-agnostic and reusable across pages.

---

## 📄 Templates Implemented
Custom templates were designed for:
- **FAQ Page**
- **Product Description Page**
- **Comparison Page**

Each template defines:
- Required fields
- Formatting rules
- Dependencies on content logic blocks

---

## 📤 Generated Outputs
The system autonomously produces the following **JSON outputs**:

- `faq.json`  
  - Minimum 5 categorized Q&A pairs  
- `product_page.json`  
  - Structured product description  
- `comparison_page.json`  
  - GlowBoost vs a fictional Product B (structured but fictional)

All outputs are **machine-readable JSON**, no free text.

## 📜 License
This project is licensed under the **MIT License**.

© 2025 **Abhijeet Sharma**

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files to use, copy, modify, merge, publish, and distribute the software for academic and evaluation purposes, subject to inclusion of this license notice.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.

## Build directory

Run these commands from a fresh clone. The application and its lockfile are in `kasparro-agentic-Abhijeet/`, not the repository root.

```sh
cd "kasparro-agentic-Abhijeet"
pnpm install --frozen-lockfile
pnpm run dev
```

Use the same directory as the base for a deployment build.
