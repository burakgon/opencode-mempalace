/**
 * Derive a mempalace "wing" name from a workspace path.
 *
 * Takes the directory basename, lowercases it, and replaces non-alphanumeric
 * characters with underscores. Empty/root paths fall back to `wing_general`.
 *
 * The underscore is not cosmetic: MemPalace's own slug rule
 * (`_safe_wing_slug` in mempalace/hooks_cli.py) normalises every separator to
 * `_`, and the wing lookup is an exact metadata match. Emitting `-` here
 * produces a wing name MemPalace never writes, so `wakeUp()` silently returns
 * an empty context for any workspace whose name contains a separator.
 *
 * Examples:
 *   /home/dat/opencode-mempalace  ->  wing_opencode_mempalace
 *   /home/dat/My Project          ->  wing_my_project
 *   /                             ->  wing_general
 *
 * Ported from option-K/opencode-plugin-mempalace src/utils.ts.
 */
export declare function getWingFromPath(workspacePath: string): string;
/**
 * Check if a workspace directory is effectively empty.
 * Ignores common metadata directories and hidden files.
 *
 * @param dir - Directory path to check
 * @returns true if empty or only contains ignored files
 *
 * Ported from option-K/opencode-plugin-mempalace src/utils.ts.
 */
export declare function isEmptyWorkspace(dir: string): boolean;
