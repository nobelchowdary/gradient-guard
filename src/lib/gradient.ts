import { Vulnerability, FixSuggestion } from "./types";

/**
 * Simulates the Gradient AI SDK for the hackathon demo.
 * In production, this would make actual API calls to DigitalOcean endpoints.
 */

// Mock delay to simulate network/processing time
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function scanRepository(repoUrl: string): Promise<Vulnerability[]> {
    try {
        const response = await fetch("/api/scan", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                repoUrl,
                // Optional: specify files to scan if known, otherwise API defaults
                filePaths: ["src/lib/utils.ts", "src/app/page.tsx", "package.json"]
            }),
        });

        if (!response.ok) {
            throw new Error("Scan failed");
        }

        const data = await response.json();
        return data.vulnerabilities || [];
    } catch (error) {
        console.error("API Scan Error:", error);
        // Fallback to empty or error state
        return [];
    }
}

export async function generateFix(vulnerability: Vulnerability): Promise<FixSuggestion> {
    try {
        const response = await fetch("/api/fix", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                vulnerability,
                codeContext: "..." // In real app, pass actual code here
            }),
        });

        if (!response.ok) {
            throw new Error("Fix generation failed");
        }

        return await response.json();
    } catch (error) {
        console.error("API Fix Error:", error);
        throw error;
    }
}

export async function fineTuneModel(repoId: string): Promise<string> {
    await delay(1500);
    return `ft-job-${Math.random().toString(36).substring(7)}`;
}
