# GradientGuard Architecture 🏗️

This document outlines how GradientGuard leverages DigitalOcean's infrastructure to provide autonomous security fixes.

## High-Level Overview

GradientGuard operates as a **Hybrid Agentic System**:
1.  **Frontend (Next.js)**: Runs on DigitalOcean App Platform. Provides the UI and orchestrates user commands.
2.  **Agent Logic (Backend)**: Connects to GitHub repositories to fetch code context.
3.  **AI Engine (Gradient™)**: Uses fine-tuned LLMs (e.g., Llama 3) hosted on DigitalOcean GPUs to analyze code and generate fixes.

```mermaid
graph TD
    User[User] -->|Repo URL| UI[Next.js App Platform]
    UI -->|Start Scan| Agent[Security Agent Service]
    
    subgraph "DigitalOcean Cloud"
        Agent -->|1. Clone & Analyze| Repo[GitHub Repository]
        Agent -->|2. Send Context| Gradient[Gradient™ AI Model Endpoint]
        
        subgraph "Gradient™ AI Platform"
            Gradient -->|Fine-Tuning| BaseLLM[Llama 3 / Mistral]
            BaseLLM -->|Inference| Fixes[Generated Code Fixes]
        end
        
        Gradient -->|3. Return Fix| Agent
    end
    
    Agent -->|4. Create PR| Repo
    Agent -->|5. Update Status| UI
```

## Core Components

### 1. The fine-Tuned Model (Gradient™)
We use DigitalOcean Gradient to host a custom version of **Llama 3 70B**, fine-tuned on a dataset of:
- **Common Vulnerabilities (CVEs)**: SQL Injection patterns, XSS, etc.
- **Secure Coding Practices**: OWASP Top 10 remediation examples.
- **Repository-Specific Context**: (Advanced) The model can be briefly fine-tuned on the user's specific codebase style.

### 2. The Agent (App Platform Worker)
A background worker (Python/Node.js) that:
- Listens for scan requests.
- Uses `git` to clone the target repository to a temporary volume.
- Parses the AST (Abstract Syntax Tree) to find relevant files.
- Sends code snippets to the Gradient Inference Endpoint.
- Receives the "Fixed" code and constructs a GitHub Pull Request.

### 3. The Dashboard (Frontend)
What we built in this prototype:
- **Visualization**: Shows the "thinking process" of the AI.
- **Human-in-the-Loop**: Users must review and approve the AI's suggested fix before the PR is created.

## Hackathon Implementation Note
For the purpose of this hackathon submission, this repository contains the **Frontend Prototype**. 
- The **AI Logic** is simulated in `src/lib/gradient.ts` to demonstrate the user experience without requiring active GPU instances or API keys during judging.
- The **Infrastructure** is designed to scale on DigitalOcean App Platform.
