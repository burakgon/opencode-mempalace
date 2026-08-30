import { type Plugin } from "@opencode-ai/plugin";
/**
 * MemPalace Plugin - Refactored using OMO factory patterns
 *
 * Architecture:
 * - Config validation via Zod (src/config/)
 * - Hooks composition via factory (src/hooks/)
 * - Feature-specific modules (src/features/)
 * - Shared utilities (src/shared/)
 * - Error classification (src/shared/error-classifier.ts)
 */
declare const mempalacePlugin: Plugin;
export default mempalacePlugin;
export { mempalacePlugin as server };
