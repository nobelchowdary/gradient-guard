/**
 * DEMO FILE: This file contains INTENTIONAL security vulnerabilities.
 * It is used to demonstrate the GradientGuard agent's detection capabilities.
 */

// Vulnerability 1: Hardcoded Secrets (CWE-798)
const AWS_ACCESS_KEY = "AKIAIOSFODNN7EXAMPLE";
const DB_PASSWORD = "super_secret_password_123";

// Vulnerability 2: Unsafe Eval (CWE-95)
function executeUserCode(code: string) {
    console.log("Executing...");
    // DANGER: Never do this in production
    eval(code);
}

// Vulnerability 3: SQL Injection (CWE-89)
function getUser(userId: string) {
    // DANGER: Template literal in SQL query
    const query = `SELECT * FROM users WHERE id = ${userId}`;
    return query;
}

export const demoConfig = {
    apiKey: "sk_live_1234567890abcdef", // Another secret
    unsafeMode: true
};
