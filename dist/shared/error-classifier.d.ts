/**
 * MemPalace Error Classification
 *
 * Following OMO patterns: hierarchical error classification for retry logic
 * and better error handling throughout the plugin.
 */
export interface ErrorInfo {
    name: string;
    message: string;
    code?: string;
    stack?: string;
}
/**
 * Check if an error from spawn/CLI operations is retryable
 */
export declare function isRetryableSpawnError(error: Error | ErrorInfo): boolean;
/**
 * Classify initialization errors
 */
export declare function classifyInitError(error: Error): "missing_dependency" | "timeout" | "unknown";
/**
 * Create a structured error object for consistent logging
 */
export declare function createErrorInfo(error: Error): ErrorInfo;
/**
 * Safe wrapper for async operations with error classification
 */
export declare function safeAsync<T>(operation: () => Promise<T>, context: string): Promise<{
    success: true;
    data: T;
} | {
    success: false;
    error: ErrorInfo;
    retryable: boolean;
}>;
