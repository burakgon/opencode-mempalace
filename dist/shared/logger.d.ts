/**
 * Flush logs immediately (synchronous).
 * Use this for critical logs that must be written immediately.
 */
export declare function flushSync(): void;
export declare function log(message: string, data?: unknown): void;
export declare function logError(message: string, error?: unknown): void;
export declare function logWarn(message: string, data?: unknown): void;
export declare function getLogFilePath(): string;
export declare function getTmpLogFilePath(): string;
/** Reset for testing - clears buffer and timer */
export declare function _resetForTesting(): void;
