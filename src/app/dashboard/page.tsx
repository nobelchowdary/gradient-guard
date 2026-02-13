"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AgentVisualizer } from "@/components/agent-visualizer";
import { Terminal, Shield, AlertTriangle, CheckCircle, Activity, Server, Github, Play, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { scanRepository, generateFix, fineTuneModel } from "@/lib/gradient";
import { Vulnerability, LogEntry, FixSuggestion } from "@/lib/types";

export default function DashboardPage() {
    const [status, setStatus] = useState<"idle" | "scanning" | "fixing" | "completed">("idle");
    const [repoUrl, setRepoUrl] = useState("github.com/noble/gradient-guard");
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
    const [selectedVuln, setSelectedVuln] = useState<Vulnerability | null>(null);
    const [fixSuggestion, setFixSuggestion] = useState<FixSuggestion | null>(null);
    const [analyzedFiles, setAnalyzedFiles] = useState(0);

    const addLog = (message: string, type: LogEntry["type"]) => {
        setLogs(prev => [{
            id: Math.random().toString(),
            timestamp: new Date().toLocaleTimeString(),
            message,
            type
        }, ...prev]);
    };

    const handleStartScan = async () => {
        if (!repoUrl) return;
        setStatus("scanning");
        setLogs([]);
        setVulnerabilities([]);
        setSelectedVuln(null);
        setFixSuggestion(null);

        addLog(`Initializing Gradient™ AI Agent for ${repoUrl}...`, "info");

        // Simulate Fine-tuning phase
        addLog("Fine-tuning model on repository context...", "info");
        await fineTuneModel("repo-123");
        addLog("Model fine-tuned successfully.", "success");

        addLog("Starting autonomous file analysis...", "info");

        // Simulate file count increment
        const fileInterval = setInterval(() => {
            setAnalyzedFiles(prev => prev + Math.floor(Math.random() * 5));
        }, 200);

        try {
            const vulns = await scanRepository(repoUrl);
            clearInterval(fileInterval);
            setVulnerabilities(vulns);
            addLog(`Analysis complete. Found ${vulns.length} vulnerabilities.`, vulns.length > 0 ? "warning" : "success");
            setStatus(vulns.length > 0 ? "fixing" : "completed");
        } catch (error) {
            clearInterval(fileInterval);
            addLog("Error during scan.", "error");
            setStatus("idle");
        }
    };

    const handleGenerateFix = async (vuln: Vulnerability) => {
        setSelectedVuln(vuln);
        addLog(`Generating fix for ${vuln.file}...`, "info");
        const fix = await generateFix(vuln);
        setFixSuggestion(fix);
        addLog("Fix generated. Waiting for approval...", "success");
    };

    const handleApplyFix = () => {
        if (!fixSuggestion) return;
        addLog(`Applying fix to ${selectedVuln?.file}...`, "success");
        addLog(`PR Created: fix(${selectedVuln?.id}): ${fixSuggestion.explanation}`, "success");

        // Remove fixed vuln from list
        setVulnerabilities(prev => prev.filter(v => v.id !== selectedVuln?.id));
        setSelectedVuln(null);
        setFixSuggestion(null);

        if (vulnerabilities.length <= 1) {
            setStatus("completed");
            addLog("All vulnerabilities resolved.", "success");
        }
    };

    return (
        <div className="min-h-screen p-6 max-w-7xl mx-auto space-y-6">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <StatCard title="Security Score" value={vulnerabilities.length > 0 ? "85%" : "100%"} icon={<Shield className="text-primary" />} />
                <StatCard title="Files Analyzed" value={analyzedFiles.toString()} icon={<Server className="text-blue-400" />} />
                <StatCard title="Vulnerabilities" value={vulnerabilities.length.toString()} icon={<AlertTriangle className="text-yellow-400" />} />
                <StatCard title="Active Agents" value={status === "idle" ? "0" : "1"} icon={<Activity className="text-purple-400" />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[700px]">
                {/* Left Column: Visualizer & Controls */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="glass-panel rounded-2xl p-8 flex flex-col items-center justify-center relative overflow-hidden min-h-[400px]">
                        <div className="absolute top-4 left-4 flex items-center gap-2 text-primary font-mono text-sm">
                            <Terminal className="w-4 h-4" /> AGENT_ID: GRADIENT_01
                        </div>

                        <AgentVisualizer status={status} />

                        <AnimatePresence mode="wait">
                            {status === "idle" ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                    className="mt-8 w-full max-w-md space-y-4"
                                >
                                    <div className="flex gap-2">
                                        <div className="relative flex-1">
                                            <Github className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <input
                                                type="text"
                                                value={repoUrl}
                                                onChange={(e) => setRepoUrl(e.target.value)}
                                                className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors"
                                                placeholder="github.com/username/repo"
                                            />
                                        </div>
                                        <button
                                            onClick={handleStartScan}
                                            className="px-6 py-3 bg-primary text-black font-bold rounded-lg hover:shadow-[0_0_20px_rgba(0,255,157,0.3)] transition-all flex items-center gap-2"
                                        >
                                            <Play className="w-4 h-4" /> Scan
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                    className="mt-8 text-center"
                                >
                                    <h2 className="text-2xl font-bold">
                                        {status === "scanning" && "Scanning Repository..."}
                                        {status === "fixing" && "Resolving Issues..."}
                                        {status === "completed" && "System Secure"}
                                    </h2>
                                    <p className="text-muted-foreground">Gradient AI is processing your codebase.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Vulnerabilities List */}
                    {vulnerabilities.length > 0 && (
                        <div className="glass-panel rounded-2xl p-6">
                            <h3 className="font-semibold mb-4 flex items-center gap-2">
                                <AlertTriangle className="w-5 h-5 text-yellow-500" /> Detected Vulnerabilities
                            </h3>
                            <div className="space-y-3">
                                {vulnerabilities.map(vuln => (
                                    <div key={vuln.id} className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between group hover:border-primary/30 transition-colors">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="px-2 py-0.5 rounded textxs font-medium bg-red-500/20 text-red-500 text-[10px] uppercase">{vuln.severity}</span>
                                                <span className="font-mono text-sm text-primary">{vuln.file}:{vuln.line}</span>
                                            </div>
                                            <p className="text-sm text-muted-foreground">{vuln.description}</p>
                                        </div>
                                        <button
                                            onClick={() => handleGenerateFix(vuln)}
                                            className="px-4 py-2 rounded-lg bg-white/5 hover:bg-primary/20 hover:text-primary transition-colors text-sm font-medium"
                                        >
                                            Verify & Fix
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Column: Logs & Fix Preview */}
                <div className="space-y-6">
                    <div className="glass-panel rounded-2xl p-4 flex flex-col h-[400px]">
                        <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
                            <h3 className="font-semibold flex items-center gap-2">
                                <Terminal className="w-4 h-4 text-muted-foreground" />
                                Agent Logs
                            </h3>
                            <span className="text-xs text-muted-foreground animate-pulse">● LIVE</span>
                        </div>
                        <div className="flex-1 overflow-y-auto space-y-3 font-mono text-xs pr-2">
                            {logs.length === 0 && <div className="text-muted-foreground text-center pt-20">System Ready</div>}
                            {logs.map(log => (
                                <div key={log.id} className="flex gap-2">
                                    <span className="text-muted-foreground">[{log.timestamp}]</span>
                                    <span className={cn(
                                        log.type === "info" && "text-blue-300",
                                        log.type === "warning" && "text-yellow-400",
                                        log.type === "success" && "text-primary",
                                        log.type === "error" && "text-red-400",
                                    )}>
                                        {log.message}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Fix Suggestion Preview */}
                    <AnimatePresence>
                        {fixSuggestion && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="glass-panel rounded-2xl p-6 border border-primary/30"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-semibold flex items-center gap-2">
                                        <CheckCircle className="w-5 h-5 text-primary" /> Proposed Fix
                                    </h3>
                                    <button onClick={() => setFixSuggestion(null)} className="text-muted-foreground hover:text-white"><X className="w-4 h-4" /></button>
                                </div>

                                <div className="space-y-4">
                                    <div className="bg-black/50 rounded-lg p-3 overflow-x-auto text-xs font-mono">
                                        <div className="text-red-400 opacity-70 mb-2 line-through">// - {fixSuggestion.originalCode}</div>
                                        <div className="text-green-400">// + {fixSuggestion.fixedCode}</div>
                                    </div>

                                    <p className="text-sm text-muted-foreground italic">
                                        "{fixSuggestion.explanation}"
                                    </p>

                                    <div className="flex gap-3 pt-2">
                                        <button
                                            onClick={handleApplyFix}
                                            className="flex-1 py-2 rounded-lg bg-primary text-black font-bold text-sm hover:shadow-[0_0_15px_rgba(0,255,157,0.4)] transition-all"
                                        >
                                            Approve & Merge PR
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, icon }: { title: string, value: string, icon: React.ReactNode }) {
    return (
        <div className="glass-panel p-4 rounded-xl flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                {icon}
            </div>
            <div>
                <p className="text-sm text-muted-foreground">{title}</p>
                <p className="text-xl font-bold">{value}</p>
            </div>
        </div>
    )
}
