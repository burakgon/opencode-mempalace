/**
 * Enhanced MemPalace CLI with error classification
 *
 * Following OMO pattern: Wraps operations with error classification
 * for better retry logic and debugging
 */
/**
 * Asynchronously mine a workspace directory into the palace.
 * Enhanced with error classification and retry logic.
 */
export declare function mine(dir: string, mode: string, wing: string): Promise<void>;
/**
 * Synchronously mine a workspace directory.
 * Used by process exit handlers.
 */
export declare function mineSync(dir: string, mode: string, wing: string): void;
/**
 * Check if mempalace is initialized for a workspace.
 * Enhanced with error classification.
 */
export declare function isInitialized(dir: string): Promise<boolean>;
/**
 * Initialize mempalace for a workspace.
 * Enhanced with error classification.
 */
export declare function initialize(dir: string): Promise<void>;
/**
 * Wake up mempalace and get L0+L1 memory for a wing.
 * Enhanced with caching and error classification.
 */
export declare function wakeUp(wing: string): Promise<string | null>;
/**
 * Clear the wakeUp cache (useful for testing)
 */
export declare function _clearWakeUpCache(): void;
/**
 * Reset for testing
 */
export declare function _resetForTesting(): void;
