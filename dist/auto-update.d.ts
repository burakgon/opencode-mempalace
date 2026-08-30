export interface UpdateResult {
    currentVersion: string | null;
    latestVersion: string | null;
    updated: boolean;
    error?: string;
}
/**
 * Check npm registry for a newer version and install it if available.
 * @param runInstall - Callback to run `bun install` in a given directory. Returns true on success.
 * @param respectPin - If true, skip update check when version is pinned in package.json
 */
export declare function checkAndUpdate(runInstall: (cwd: string) => Promise<boolean>, respectPin?: boolean): Promise<UpdateResult>;
