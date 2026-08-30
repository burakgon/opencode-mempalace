/**
 * Per-session message counter + mining locks.
 *
 * Tracks how many chat messages have passed per session since the last
 * mining operation, and provides atomic acquire/release semantics to
 * prevent concurrent `mine()` invocations against the same session.
 *
 * Ported from option-K/opencode-plugin-mempalace src/state.ts.
 */
export declare class StateManager {
    private counts;
    private miningLocks;
    private threshold;
    constructor(threshold?: number);
    /**
     * Increment the message counter for a session.
     * Returns `true` and resets the counter if the threshold has been reached.
     */
    incrementAndCheck(sessionId: string): boolean;
    /** True if any messages have been counted for this session since the last mine/reset. */
    hasPendingMessages(sessionId: string): boolean;
    /** Reset a session's counter to zero (call after a successful mine). */
    resetCount(sessionId: string): void;
    /**
     * Returns all session IDs that have pending messages AND are not currently
     * locked for mining. Used by exit handlers to flush unsaved state.
     */
    getDirtySessions(): string[];
    /**
     * Attempt to acquire the mining lock for a session.
     * Returns `false` if the lock is already held (another mine is in flight).
     */
    acquireMiningLock(sessionId: string): boolean;
    /** Release the mining lock for a session. Safe to call even if not held. */
    releaseMiningLock(sessionId: string): void;
    /** Reset for testing - clears all internal state */
    _resetForTesting(): void;
}
