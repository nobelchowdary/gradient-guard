import simpleGit from "simple-git";
import { v4 as uuidv4 } from "uuid";
import path from "path";
import fs from "fs";
import { glob } from "glob";

// Constants
const TEMP_DIR = path.join(process.cwd(), "temp_clones");

// Ensure temp directory exists
if (!fs.existsSync(TEMP_DIR)) {
    fs.mkdirSync(TEMP_DIR);
}

export interface ScannedFile {
    path: string;
    content: string;
}

export async function cloneAndScanRepository(repoUrl: string): Promise<{ sessionId: string, files: ScannedFile[] }> {
    const sessionId = uuidv4();
    const targetDir = path.join(TEMP_DIR, sessionId);

    try {
        console.log(`Cloning ${repoUrl} to ${targetDir}...`);

        // 1. Clone Repository (Depth 1 for speed)
        await simpleGit().clone(repoUrl, targetDir, ["--depth", "1"]);

        // 2. Scan for Code Files
        // Ignore: node_modules, .git, images, lockfiles, etc.
        const files = await glob("**/*.{ts,tsx,js,jsx,py,go,java,c,cpp,h}", {
            cwd: targetDir,
            ignore: [
                "**/node_modules/**",
                "**/.git/**",
                "**/dist/**",
                "**/build/**",
                "**/*.test.{ts,js}",
                "**/*.spec.{ts,js}"
            ],
            nodir: true,
            absolute: true
        });

        // 3. Read File Contents (Limit to reasonable size/count for demo)
        // Hard limit: Scan max 20 files to prevent blowing up LLM tokens
        const selectedFiles = files.slice(0, 20);

        const scannedFiles: ScannedFile[] = [];

        for (const filePath of selectedFiles) {
            const content = fs.readFileSync(filePath, "utf-8");
            // relative path from repo root
            const relPath = path.relative(targetDir, filePath);

            scannedFiles.push({
                path: relPath,
                content
            });
        }

        // Cleanup happens in a separate background job or explicitly
        // For now, we enhance the return object to include a cleanup function

        return {
            sessionId,
            files: scannedFiles
        };

    } catch (error) {
        console.error("Git Clone/Scan Error:", error);
        throw error;
    }
}

export async function cleanupRepository(sessionId: string) {
    const targetDir = path.join(TEMP_DIR, sessionId);
    if (fs.existsSync(targetDir)) {
        fs.rmSync(targetDir, { recursive: true, force: true });
    }
}
