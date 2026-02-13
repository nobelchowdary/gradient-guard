export type VulnerabilitySeverity = "low" | "medium" | "high" | "critical";

export interface Vulnerability {
    id: string;
    file: string;
    line: number;
    description: string;
    severity: VulnerabilitySeverity;
    cwe?: string; // Common Weakness Enumeration ID
}

export interface FixSuggestion {
    vulnerabilityId: string;
    originalCode: string;
    fixedCode: string;
    explanation: string;
    confidence: number;
}

export interface AgentStatus {
    state: "idle" | "scanning" | "analyzing" | "fixing" | "verifying" | "completed" | "error";
    currentFile?: string;
    progress: number;
    logs: LogEntry[];
}

export interface LogEntry {
    id: string;
    timestamp: string;
    message: string;
    type: "info" | "warning" | "success" | "error";
}
