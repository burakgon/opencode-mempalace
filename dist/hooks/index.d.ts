import type { StateManager } from "../shared/state.js";
export interface HooksContext {
    sessionsSeen: Set<string>;
    diaryWritten: Set<string>;
    wing: string;
    workspaceDir: string;
    stateManager: StateManager;
    disableAutoLoad: boolean;
    autoMiningEnabled: boolean;
    ensureInitialized: () => Promise<"ready" | "initializing" | "empty">;
}
export interface CreatedHooks {
    systemTransform: (input: {
        sessionID?: string;
        model: unknown;
    }, output: {
        system: string[];
    }) => Promise<void>;
    chatMessage: (input: {
        sessionID: string;
        messageID?: string;
    }, output: {
        parts: Array<{
            type: string;
            text?: string;
            [key: string]: unknown;
        }>;
    }) => Promise<void>;
    toolExecuteAfter: (input: {
        tool: string;
        sessionID: string;
        callID: string;
        args: unknown;
    }) => Promise<void>;
    sessionCompacting: (input: {
        sessionID: string;
    }, output: {
        context: string[];
        prompt?: string;
    }) => Promise<void>;
    event: (params: {
        event: unknown;
    }) => Promise<void>;
}
export declare function createHooks(context: HooksContext): CreatedHooks;
