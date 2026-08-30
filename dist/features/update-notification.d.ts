import type { UpdateResult } from "../auto-update.js";
export interface UpdateContext {
    updateResult: UpdateResult | null;
    PLUGIN_VERSION: string;
}
export declare function createUpdateNotification(context: UpdateContext): string | null;
