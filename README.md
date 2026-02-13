# GradientGuard 🛡️

**Autonomous Security Agent powered by DigitalOcean Gradient™ AI.**

GradientGuard connects to your repositories, uses fine-tuned LLMs running on DigitalOcean's high-performance GPU infrastructure to analyze code context, and autonomously opens Pull Requests to fix security vulnerabilities.

## 🚀 Built For
**DigitalOcean Gradient™ AI Hackathon**

## ✨ Features
- **Mission Control Dashboard**: Real-time visualization of agent activities.
- **Autonomous Scans**: Simulates cloning and analyzing repo content.
- **Context-Aware Fixes**: Uses (mocked) fine-tuned models to specific repository patterns.
- **One-Click Remediation**: Approve and merge security fixes instantly.
- **Agent Visualizer**: Dynamic UI showing the "brain" of the agent at work.

## 🏗️ Architecture
This project is designed to run on **DigitalOcean App Platform** connecting to **Gradient™ AI** for inference.

- [View System Architecture (Mermaid Diagram)](./ARCHITECTURE.md)
- **Current State**: High-Fidelity Prototype (Simulated AI Logic for Demo purposes).

## 🛠️ Tech Stack
- **Frontend**: Next.js 14 (App Router), TypeScript
- **Styling**: TailwindCSS v4, Framer Motion (Animations)
- **Icons**: Lucide React
- **AI Infrastructure**: DigitalOcean Gradient™ (Simulated via SDK abstraction)

## 🏃‍♂️ Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```

3.  **Open Browser**
    Navigate to `http://localhost:3000`

## 📸 Screenshots

*(Add screenshots here)*

## 📄 License
MIT
