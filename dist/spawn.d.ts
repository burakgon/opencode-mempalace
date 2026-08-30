/**
 * Runtime-agnostic spawn utilities.
 * Works with both Bun and Node.js runtimes.
 * Prefers Bun.spawn when available, falls back to child_process.
 */
/**
 * Check if running in Bun runtime
 */
export declare function isBunRuntime(): boolean;
/**
 * Spawn a process asynchronously (runtime-agnostic)
 */
export declare function spawnAsync(cmd: string, args: string[], options?: {
    timeout?: number;
    stdout?: "pipe" | "ignore";
    stderr?: "pipe" | "ignore";
}): Promise<{
    exitCode: number;
    stdout?: string;
}>;
/**
 * Spawn a process synchronously (runtime-agnostic)
 */
export declare function spawnSyncWrapper(cmd: string, args: string[], options?: {
    timeout?: number;
    stdout?: "pipe" | "ignore";
    stderr?: "pipe" | "ignore";
}): {
    exitCode: number;
    stdout?: string;
};
/**
 * Run a command and return true if successful (async)
 */
export declare function runCommand(cmd: string, args: string[], timeout?: number): Promise<boolean>;
/**
 * Run a command and return true if successful (sync)
 */
export declare function runCommandSync(cmd: string, args: string[], timeout?: number): boolean;
/**
 * Run a command and return stdout if successful (async)
 */
export declare function runCommandWithOutput(cmd: string, args: string[], timeout?: number): Promise<string | null>;
