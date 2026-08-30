import type { StateManager } from "../shared/state.js";
export interface DisposeContext {
    autoMiningEnabled: boolean;
    stateManager: StateManager;
    workspaceDir: string;
    wing: string;
}
export interface DisposeFns {
    flushDirtySessions: () => void;
    dispose: () => void;
}
export declare function createPluginDispose(context: DisposeContext): DisposeFns;
