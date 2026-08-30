import { z } from "zod";
export declare const MempalacePluginOptionsSchema: z.ZodObject<{
    mcpCommand: z.ZodDefault<z.ZodArray<z.ZodString>>;
    disableMcp: z.ZodDefault<z.ZodBoolean>;
    disableProtocol: z.ZodDefault<z.ZodBoolean>;
    disableAutoLoad: z.ZodDefault<z.ZodBoolean>;
    disableAutoUpdate: z.ZodDefault<z.ZodBoolean>;
    palacePath: z.ZodOptional<z.ZodString>;
    disableAutoMining: z.ZodDefault<z.ZodBoolean>;
    threshold: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
export type MempalacePluginOptions = z.infer<typeof MempalacePluginOptionsSchema>;
/**
 * Parse and validate plugin options with Zod
 * Returns validated config or falls back to defaults on error
 */
export declare function parsePluginOptions(options?: Record<string, unknown>): MempalacePluginOptions;
/**
 * Partial config parsing - allows partial configuration
 * Useful for validating user overrides without requiring all fields
 */
export declare function parsePartialOptions(options?: Record<string, unknown>): Partial<MempalacePluginOptions>;
export declare const DEFAULT_MCP_COMMAND: readonly ["python3", "-m", "mempalace.mcp_server"];
