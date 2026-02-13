"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Terminal, Lock } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl space-y-8"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-sm text-primary font-medium animate-pulse-slow">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Powered by DigitalOcean Gradient™ AI
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          Secure Your Code with <br />
          <span className="text-gradient">Autonomous Intelligence</span>
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          GradientGuard connects to your repositories, analyzes security vulnerabilities using custom fine-tuned models, and autonomously drafts fix Pull Requests.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/dashboard">
            <button className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold text-lg hover:shadow-[0_0_30px_rgba(0,255,157,0.4)] transition-all flex items-center gap-2 group">
              Start Scanning <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link href="https://docs.digitalocean.com/products/gradient/" target="_blank">
            <button className="px-8 py-4 rounded-full glass-panel hover:bg-white/5 transition-colors font-medium text-lg flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" /> View Documentation
            </button>
          </Link>
        </div>
      </motion.div>

      {/* Features Grid */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-24"
      >
        <FeatureCard
          icon={<Shield className="w-8 h-8 text-primary" />}
          title="Vulnerability Detection"
          description="Real-time scanning of your codebase to identify OWASP Top 10 vulnerabilities."
        />
        <FeatureCard
          icon={<Terminal className="w-8 h-8 text-blue-400" />}
          title="Autonomous Fixing"
          description="Generates production-ready code fixes and opens Pull Requests automatically."
        />
        <FeatureCard
          icon={<Lock className="w-8 h-8 text-purple-400" />}
          title="Privacy First"
          description="Your code never leaves the secure Gradient private cloud environment."
        />
      </motion.div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-2xl glass-panel hover:bg-white/5 transition-all hover:-translate-y-1">
      <div className="mb-4 bg-white/5 w-14 h-14 rounded-xl flex items-center justify-center border border-white/10">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
