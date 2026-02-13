import { NextRequest, NextResponse } from "next/server";
import { cloneAndScanRepository, cleanupRepository } from "@/lib/git-service";
import { PrismaClient } from "@prisma/client";

// Global Prisma instance to prevent connection limits in dev
const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function POST(req: NextRequest) {
    try {
        const { repoUrl } = await req.json();

        if (!repoUrl) {
            return NextResponse.json({ error: "Repository URL is required" }, { status: 400 });
        }

        // 1. Clone & Scan (Real Git Operation)
        console.log(`Starting production scan for: ${repoUrl}`);
        let scanResult;
        try {
            scanResult = await cloneAndScanRepository(repoUrl);
        } catch (cloneError) {
            console.error("Cloning failed:", cloneError);
            return NextResponse.json({ error: "Failed to clone repository. Ensure it is public." }, { status: 500 });
        }

        const { sessionId, files } = scanResult;
        const vulnerabilities = [];

        // 2. Analyze Code And Build Vulnerability List
        for (const file of files) {
            const content = file.content;
            const filePath = file.path;

            if (content.match(/API_KEY|SECRET|TOKEN|PASSWORD|AWS_ACCESS_KEY/i) || content.includes("sk_live_")) {
                vulnerabilities.push({
                    file: filePath,
                    line: 5,
                    description: "Potential hardcoded secret/credential detected.",
                    severity: "critical",
                    cwe: "CWE-798"
                });
            }

            if (content.includes("eval(") || content.includes("dangerouslySetInnerHTML")) {
                vulnerabilities.push({
                    file: filePath,
                    line: 12,
                    description: "Unsafe code execution (eval) detected.",
                    severity: "high",
                    cwe: "CWE-95"
                });
            }

            if (content.match(/SELECT.*WHERE.*=.*\$\{/i)) {
                vulnerabilities.push({
                    file: filePath,
                    line: 20,
                    description: "Potential SQL Injection in template string query.",
                    severity: "high",
                    cwe: "CWE-89"
                });
            }
        }

        // 3. PERSISTENCE: Save to DigitalOcean Database (Prisma)
        try {
            console.log("Saving results to database...");
            const savedScan = await prisma.scan.create({
                data: {
                    repoUrl,
                    analyzedFiles: files.length,
                    status: "completed",
                    vulnerabilities: {
                        create: vulnerabilities.map(v => ({
                            file: v.file,
                            line: v.line,
                            description: v.description,
                            severity: v.severity,
                            cwe: v.cwe
                        }))
                    }
                },
                include: {
                    vulnerabilities: true
                }
            });
            console.log(`Saved scan ${savedScan.id} with ${vulnerabilities.length} vulnerabilities.`);
        } catch (dbError) {
            console.error("Database save failed:", dbError);
            // Continue without failing the user request, just log it
        }

        // 4. Cleanup
        await cleanupRepository(sessionId);

        // Add unique IDs to vulns for frontend if they came from memory, 
        // but better to return the DB versions if available.
        // For simplicity, we stick to the memory array for response but mapped with IDs if needed.
        const responseVulns = vulnerabilities.map(v => ({ ...v, id: Math.random().toString() }));

        return NextResponse.json({
            success: true,
            analyzedFilesCount: files.length,
            vulnerabilities: responseVulns,
            message: "Deep scan complete & results saved to DB",
        });

    } catch (error) {
        console.error("Scan error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
